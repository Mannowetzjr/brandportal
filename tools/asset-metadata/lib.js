/*
 * Asset Library metadata sync — shared logic for the manual tool (sync.js) and the scheduled /
 * event-driven job (sync-da.js).
 *
 * Tiles are "Asset" blocks (one per tile) or rows of an older "Asset Library" block:
 *   | image or link | Title | Description |
 * For a tile whose asset is on AEM (*.adobeaemcloud.com/content/dam/…) it reads
 * <asset>/jcr:content/metadata.json (public on publish):
 *   title       = dc:title       || autogen:title       || file name
 *   description = dc:description || autogen:description || ''
 * Alt text follows the title.
 *
 * Text typed by authors is kept. `state.generated` remembers what was written for which asset:
 *   - empty title / description / alt                         -> filled
 *   - text written for a DIFFERENT asset (image swapped)       -> refreshed
 *   - text written before the asset's metadata changed in AEM  -> refreshed
 *   - any other text                                          -> kept (typed by an author)
 * Extra cells after the third are removed (block tables keep three columns).
 */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s) => esc(s).replace(/"/g, '&quot;');
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const textOf = (html) => decode(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
const first = (v) => (Array.isArray(v) ? v[0] : v);
const prettyName = (name) => name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim();
const para = (s) => (s ? `<p>${esc(s)}</p>` : '');

/** Blocks named asset / asset-library with their rows: [{ name, rows: [{ start, end, cells }] }]. */
function findBlocks(html) {
  const blocks = [];
  const open = /<div class="(asset|asset-library)(?:\s[^"]*)?">/g;
  let b;
  // eslint-disable-next-line no-cond-assign
  while ((b = open.exec(html))) {
    const tag = /<(\/?)div\b[^>]*>/g;
    tag.lastIndex = b.index;
    const rows = [];
    let depth = 0;
    let row;
    let cellStart;
    let m;
    // eslint-disable-next-line no-cond-assign
    while ((m = tag.exec(html))) {
      if (!m[1]) {
        depth += 1;
        if (depth === 2) row = { start: m.index, cells: [] };
        if (depth === 3) cellStart = m.index + m[0].length;
      } else {
        if (depth === 3) row.cells.push(html.slice(cellStart, m.index));
        if (depth === 2) {
          row.end = m.index + m[0].length;
          rows.push(row);
        }
        depth -= 1;
        if (depth === 0) break;
      }
    }
    blocks.push({ name: b[1], rows: b[1] === 'asset' ? rows.slice(0, 1) : rows });
  }
  return blocks;
}

/** The single AEM asset in a cell, or null. */
function aemAsset(cell) {
  const urls = new Set();
  for (const m of cell.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)) urls.add(decode(m[1]));
  for (const m of cell.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) urls.add(decode(m[1]));
  const aem = [...urls].map((u) => {
    try { return new URL(u); } catch (e) { return null; }
  }).filter((u) => u && /\.adobeaemcloud\.com$/.test(u.hostname)
    && decodeURIComponent(u.pathname).startsWith('/content/dam/'));
  const paths = new Set(aem.map((u) => decodeURIComponent(u.pathname)));
  return paths.size === 1 ? { origin: aem[0].origin, path: [...paths][0] } : null;
}

async function metadataFor({ origin, path: assetPath }) {
  const url = `${origin}${assetPath.split('/').map(encodeURIComponent).join('/')}/jcr:content/metadata.json`;
  const resp = await fetch(url);
  if (!resp.ok) throw new Error(`metadata ${resp.status}`);
  const meta = await resp.json();
  return {
    title: first(meta['dc:title']) || first(meta['autogen:title']) || prettyName(assetPath.split('/').pop()),
    description: first(meta['dc:description']) || first(meta['autogen:description']) || '',
  };
}

const altOf = (cell) => decode(cell.match(/<img\b[^>]*\balt="([^"]*)"/)?.[1] || '');
const setAlt = (cell, alt) => cell.replace(/(<img\b[^>]*\balt=")[^"]*(")/g, `$1${escAttr(alt)}$2`)
  .replace(/<img\b(?![^>]*\balt=)/g, `<img alt="${escAttr(alt)}"`);

async function syncHtml(input, state) {
  let html = input;
  const report = [];
  const rows = findBlocks(html).flatMap((b) => b.rows).sort((a, z) => z.start - a.start);
  // text this tool generated before, per asset path
  const generated = state.generated || {};
  const wroteFor = (field, value) => Object.entries(generated)
    .filter(([, g]) => value && g[field] === value).map(([p]) => p);
  for (const row of rows) {
    const [assetCell = '', titleCell = '', descCell = ''] = row.cells;
    let cell = assetCell;
    let title = titleCell;
    let desc = descCell;
    const changes = [];
    if (row.cells.length > 3) changes.push('extra-cells-removed');
    const asset = aemAsset(assetCell);
    if (asset) {
      let meta;
      try {
        // eslint-disable-next-line no-await-in-loop
        meta = await metadataFor(asset);
      } catch (e) {
        report.push({ asset: asset.path, error: e.message });
        meta = null;
      }
      if (meta) {
        // stale = text this tool wrote earlier that no longer fits: written for another asset
        // (the image was swapped since), or for this asset before its metadata changed in AEM
        const stale = (field, value) => {
          const owners = wroteFor(field, value);
          if (!owners.length) return false; // typed by an author: keep
          if (!owners.includes(asset.path)) return true;
          return generated[asset.path][field] !== meta[field];
        };
        const t = textOf(titleCell);
        const d = textOf(descCell);
        const alt = altOf(assetCell);
        if ((!t || stale('title', t)) && t !== meta.title) { title = para(meta.title); changes.push('title'); }
        if (meta.description && (!d || stale('description', d)) && d !== meta.description) {
          desc = para(meta.description); changes.push('description');
        }
        if (/<img\b/.test(assetCell) && (!alt || stale('title', alt)) && alt !== meta.title) {
          cell = setAlt(assetCell, meta.title); changes.push('alt');
        }
        generated[asset.path] = { title: meta.title, description: meta.description };
      }
    }
    if (!changes.length) {
      if (asset) report.push({ asset: asset.path, unchanged: true });
    } else {
      html = `${html.slice(0, row.start)}<div><div>${cell}</div><div>${title}</div><div>${desc}</div></div>${html.slice(row.end)}`;
      report.push({ asset: asset?.path || '(not on AEM)', changes, title: textOf(title).slice(0, 70) });
    }
  }
  state.generated = generated;
  return { html, report: report.reverse(), changed: html !== input };
}


/** AEM asset paths used by tiles in a page (for event-driven runs). */
function assetPaths(html) {
  return findBlocks(html).flatMap((b) => b.rows).map((r) => aemAsset(r.cells[0] || '')?.path)
    .filter(Boolean);
}

module.exports = { syncHtml, assetPaths };
