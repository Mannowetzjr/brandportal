#!/usr/bin/env node
/*
 * Fills Asset Library tile titles, descriptions and alt text from AEM Assets metadata.
 *
 *   node tools/asset-metadata/sync.js [--dry-run] content/asset-library/*.plain.html
 *
 * For every block row whose first cell holds ONE asset from AEM (an image or link under
 * /content/dam/ on *.adobeaemcloud.com), it reads <asset>/jcr:content/metadata.json from that
 * host (public on publish) and uses
 *   title       = dc:title       || autogen:title       || file name
 *   description = dc:description || autogen:description || ''
 *
 * Rows whose title is "remove" (or "delete" / "hide") are deleted from the page.
 *
 * Rules (manual text always wins unless the image was swapped):
 *   - a 4th cell records the AEM path the text belongs to (never shown on the page)
 *   - recorded path == current asset  -> only EMPTY title / description / alt are filled
 *   - recorded path != current asset  -> image was swapped: title, description and alt refreshed
 *   - no recorded path yet            -> only empty fields are filled, then the path is recorded
 *
 * Only edits the given local files; uploading to Document Authoring is a separate step.
 */
const fs = require('fs');

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const files = args.filter((a) => !a.startsWith('--'));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s) => esc(s).replace(/"/g, '&quot;');
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const textOf = (html) => decode(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
const first = (v) => (Array.isArray(v) ? v[0] : v);
const prettyName = (name) => name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim();

/** Rows of the first asset-library block: [{ start, end, cells: [html…] }] (offsets into html). */
function blockRows(html) {
  const start = html.indexOf('<div class="asset-library">');
  if (start < 0) return null;
  const tag = /<(\/?)div\b[^>]*>/g;
  tag.lastIndex = start;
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
  return rows;
}

/** The single AEM asset URL in a cell, or null (none, several, or not on AEM). */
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

async function metadataFor({ origin, path }) {
  const url = `${origin}${path.split('/').map(encodeURIComponent).join('/')}/jcr:content/metadata.json`;
  const resp = await fetch(url);
  if (!resp.ok) throw new Error(`metadata ${resp.status} for ${path}`);
  const meta = await resp.json();
  const name = path.split('/').pop();
  return {
    title: first(meta['dc:title']) || first(meta['autogen:title']) || prettyName(name),
    description: first(meta['dc:description']) || first(meta['autogen:description']) || '',
  };
}

const setAlt = (cell, alt) => cell.replace(/(<img\b[^>]*\balt=")[^"]*(")/g, `$1${escAttr(alt)}$2`)
  .replace(/<img\b(?![^>]*\balt=)/g, `<img alt="${escAttr(alt)}"`);
const altOf = (cell) => decode(cell.match(/<img\b[^>]*\balt="([^"]*)"/)?.[1] || '');
const para = (s) => (s ? `<p>${esc(s)}</p>` : '');

async function syncFile(file) {
  let html = fs.readFileSync(file, 'utf8');
  const rows = blockRows(html);
  if (!rows) return [];
  const report = [];
  // rewrite from the end so earlier offsets stay valid
  for (let i = rows.length - 1; i >= 0; i -= 1) {
    const row = rows[i];
    const [assetCell, titleCell = '', descCell = '', sourceCell = ''] = row.cells;
    // tiles marked "remove" in layout view are deleted from the page
    if (/^(remove|delete|hide)$/i.test(textOf(titleCell))) {
      html = html.slice(0, row.start) + html.slice(row.end);
      report.push({ row: i, removed: true, asset: aemAsset(assetCell || '')?.path
        || decode((assetCell || '').match(/\b(?:src|href)="([^"]+)"/)?.[1] || '').split('/').pop() });
      continue;
    }
    const asset = assetCell && aemAsset(assetCell);
    if (!asset) continue;
    let meta;
    try {
      // eslint-disable-next-line no-await-in-loop
      meta = await metadataFor(asset);
    } catch (e) {
      report.push({ row: i, asset: asset.path, error: e.message });
      continue;
    }
    const recorded = textOf(sourceCell);
    const swapped = recorded && recorded !== asset.path;
    const changes = [];
    let title = titleCell;
    let desc = descCell;
    let cell = assetCell;
    if (swapped || !textOf(titleCell)) {
      if (textOf(titleCell) !== meta.title) { title = para(meta.title); changes.push('title'); }
    }
    if (swapped || !textOf(descCell)) {
      if (meta.description && textOf(descCell) !== meta.description) { desc = para(meta.description); changes.push('description'); }
    }
    if (/<img\b/.test(assetCell) && (swapped || !altOf(assetCell))) {
      if (altOf(assetCell) !== meta.title) { cell = setAlt(assetCell, meta.title); changes.push('alt'); }
    }
    if (recorded !== asset.path) changes.push('source');
    if (!changes.length) {
      report.push({ row: i, asset: asset.path, unchanged: true });
      continue;
    }
    const rebuilt = `<div><div>${cell}</div><div>${title}</div><div>${desc}</div><div><p>${esc(asset.path)}</p></div></div>`;
    html = html.slice(0, row.start) + rebuilt + html.slice(row.end);
    report.push({ row: i, asset: asset.path, swapped: !!swapped, changes, title: textOf(title), description: textOf(desc).slice(0, 80) });
  }
  if (!dryRun) fs.writeFileSync(file, html);
  return report.reverse();
}

(async () => {
  if (!files.length) {
    console.error('usage: node tools/asset-metadata/sync.js [--dry-run] <page.plain.html>…');
    process.exit(1);
  }
  for (const file of files) {
    // eslint-disable-next-line no-await-in-loop
    const report = await syncFile(file);
    console.log(`\n${file}${dryRun ? ' (dry run)' : ''}`);
    if (!report.length) console.log('  no AEM assets');
    report.forEach((r) => console.log('  ', JSON.stringify(r)));
  }
})();
