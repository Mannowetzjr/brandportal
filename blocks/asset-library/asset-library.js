/**
 * Asset Library — grid of downloadable brand assets (from AEM Assets) with detail pages.
 *
 * Content model (layout-view friendly): each asset is its own "Asset" block
 *   | image or link | Title (optional) | Description (optional) |
 * so authors can select a tile and delete it with the editor's block toolbar, and add one by
 * dragging the "Asset" block from the library. Asset blocks in a section form one grid.
 * An "Asset Library" block without rows in the same section adds search, the count and
 * detail pages (?asset=<slug>). Authored images and Title/Description cells are MOVED into the
 * tiles (never copied), so layout view can replace images by drag and drop and edit text.
 *
 * Fallbacks: an Asset Library block WITH rows renders them as tiles itself (older pages), and one
 * with an Endpoint row and no rows loads assets from a service (see services/asset-library).
 */
import { readBlockConfig, toClassName } from '../../scripts/aem.js';
import portalConfig from '../../scripts/portal-config.js';

const IMAGE_EXT = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'avif', 'svg', 'tif', 'tiff'];

/** True inside Experience Workspace layout view (or Universal Editor). */
const IN_EDITOR = /\.(preview|ue)\.da\.live$/.test(window.location.hostname);

/**
 * The "New asset" placeholder image (blocks/asset-library/asset-library-placeholder.png) that the
 * block library's example row carries, so "Add item" in layout view adds a row with an image that
 * authors can replace by dropping an asset on it. Recognised by its file name, its media-store
 * name (the store is content-addressed, so the copy is always this name), or its size 1203 × 902.
 */
const PLACEHOLDER_MEDIA = 'media_19287805327d7e0fbe34b730138dbebb778aa284c';

function isPlaceholder(img) {
  const src = img.getAttribute('src') || '';
  if (/asset-library-placeholder\.png/.test(src) || src.includes(PLACEHOLDER_MEDIA)) return true;
  return img.getAttribute('width') === '1203' && img.getAttribute('height') === '902';
}

function safeUrl(value, base) {
  if (!value || typeof value !== 'string') return null;
  try {
    const url = new URL(value, base);
    return ['http:', 'https:', 'blob:', 'data:'].includes(url.protocol) ? url : null;
  } catch (e) {
    return null;
  }
}

function text(value) {
  if (value == null) return '';
  if (typeof value === 'string') return value.trim();
  if (Array.isArray(value)) return value.map(text).filter(Boolean).join(', ');
  if (typeof value === 'object') return text(value.plaintext ?? value.text ?? value.markdown ?? value.title ?? '');
  return String(value);
}

function list(value) {
  if (value == null) return [];
  return (Array.isArray(value) ? value : String(value).split(','))
    .map((v) => text(v).toLowerCase())
    .filter(Boolean);
}

function fileName(path) {
  return decodeURIComponent((path || '').split('?')[0].split('/').pop() || '');
}

function extension(path) {
  const name = fileName(path);
  return name.includes('.') ? name.split('.').pop().toLowerCase() : '';
}

function formatSize(bytes) {
  const n = Number(bytes);
  if (!n) return '';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.min(Math.floor(Math.log(n) / Math.log(1024)), units.length - 1);
  return `${(n / 1024 ** i).toFixed(i ? 1 : 0)} ${units[i]}`;
}

/** Finds the first `items` array in the response (service or GraphQL shape). */
function findItems(node) {
  if (!node || typeof node !== 'object') return null;
  if (Array.isArray(node.items)) return node.items;
  if (Array.isArray(node)) return node;
  return Object.values(node).reduce((found, child) => found || findItems(child), null);
}

/** Normalises one response item into what the card needs. */
function toAsset(item, base) {
  const ref = item.asset || item.file || item.image || item.reference || item;
  const path = ref._path || item._path || '';
  const download = safeUrl(item.downloadUrl || ref._publishUrl || ref._authorUrl || ref.url, base);
  const name = text(item.fileName) || fileName(download?.pathname || path);
  const ext = extension(name || path);
  const mime = text(ref.mimeType || ref.format || item.mimeType || item.format);
  const isImage = mime.startsWith('image/') || IMAGE_EXT.includes(ext);

  let preview = safeUrl(item.previewUrl, base);
  const dynamic = safeUrl(ref._dynamicUrl, base);
  if (!preview && dynamic) {
    dynamic.searchParams.set('width', '640');
    dynamic.searchParams.set('preferwebp', 'true');
    preview = dynamic;
  }
  if (!preview && isImage) preview = download;
  const thumb = safeUrl(item.thumbnail?._publishUrl || item.thumbnail?._dynamicUrl || item.thumbnail, base);
  if (thumb) preview = thumb;

  let format = mime;
  if (mime.includes('/')) {
    format = mime.split('/').pop().replace(/^svg\+xml$/, 'svg');
    if (/^(vnd\.|x-|octet-stream)/.test(format)) format = ext;
  }
  format = format || ext;

  const title = text(item.title) || text(item.name) || name || 'Untitled asset';
  const description = text(item.description);
  const bg = text(item.previewBackground).toLowerCase();
  const darkPreview = bg ? bg === 'dark'
    : /\b(reversed|cream|white|inverse)\b/i.test(title) || /\b(reversed|for dark backgrounds?)\b/i.test(description);
  const width = item.width || ref.width;
  const height = item.height || ref.height;

  return {
    parts: item.parts || null,
    largePreview: safeUrl(item.largePreview, base),
    title,
    description,
    darkPreview,
    fileName: name,
    categories: list(item.category || item.categories),
    tags: list(item.tags || item.keywords),
    download,
    isLink: !ext && !mime,
    preview,
    fallbackPreview: safeUrl(item.fallbackPreview, base),
    format: format ? format.toUpperCase() : '',
    size: formatSize(ref.size || ref.fileSize || item.size),
    dimensions: width && height ? `${width} × ${height}` : '',
  };
}

function el(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

function showPlaceholder(media, asset) {
  media.querySelector('img')?.remove();
  media.classList.add('asset-library-media-placeholder');
  media.textContent = asset.format || (asset.isLink ? 'LINK' : 'FILE');
}

/**
 * Saves a file under its own name. Browsers ignore the download attribute for files on
 * other domains, so the file is fetched (needs CORS on the file host) and saved as a blob;
 * if that is not allowed, the file opens in a new tab instead.
 */
async function saveFile(asset, button) {
  if (button.getAttribute('aria-busy') === 'true') return;
  const label = button.textContent;
  button.setAttribute('aria-busy', 'true');
  button.textContent = 'Preparing…';
  try {
    const resp = await fetch(asset.download.href, { mode: 'cors' });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const blobUrl = URL.createObjectURL(await resp.blob());
    const tmp = document.createElement('a');
    tmp.href = blobUrl;
    tmp.download = asset.fileName || 'download';
    document.body.append(tmp);
    tmp.click();
    tmp.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
  } catch (e) {
    window.open(asset.download.href, '_blank', 'noopener');
  } finally {
    button.textContent = label;
    button.removeAttribute('aria-busy');
  }
}

function buildDownload(asset, className = 'button asset-library-download') {
  const label = asset.isLink ? 'Open' : 'Download';
  const a = el('a', className, label);
  a.href = asset.download.href;
  a.setAttribute('aria-label', `${label} ${asset.title}`);
  if (asset.isLink) {
    a.target = '_blank';
    a.rel = 'noopener';
  } else {
    a.setAttribute('download', asset.fileName || '');
    a.addEventListener('click', (e) => {
      e.preventDefault();
      saveFile(asset, a);
    });
  }
  return a;
}

/**
 * Measures artwork on a 64×64 copy: transparent images whose visible pixels are light
 * (white or cream logos, badges) are 'light'; transparent images with dark shapes are 'dark'.
 * Opaque images (photos) and images that can't be read (no CORS) return null.
 */
function measureArtwork(src) {
  return new Promise((resolve) => {
    const probe = new Image();
    probe.crossOrigin = 'anonymous';
    probe.decoding = 'async';
    probe.addEventListener('error', () => resolve(null));
    probe.addEventListener('load', () => {
      try {
        const size = 64;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(probe, 0, 0, size, size);
        const { data } = ctx.getImageData(0, 0, size, size);
        let visible = 0;
        let luminance = 0;
        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] > 32) {
            visible += 1;
            luminance += (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
          }
        }
        const transparent = 1 - visible / (size * size);
        if (!visible || transparent < 0.1) {
          resolve(null);
          return;
        }
        const average = luminance / visible;
        if (average > 0.75) resolve('light');
        else if (average < 0.45) resolve('dark');
        else resolve(null);
      } catch (e) {
        resolve(null); // canvas tainted (file host without CORS)
      }
    });
    probe.src = src;
  });
}

/** Gives light artwork a dark background (and dark artwork a light one) once the image loads. */
function adaptBackground(media, img) {
  const run = () => {
    const src = img.currentSrc || img.src;
    if (!src || media.classList.contains('asset-library-media-placeholder')) return;
    // only images from this site (published images live in its media store): reading pixels
    // of images from other hosts needs CORS and logs console errors where it's missing
    if (new URL(src, window.location.href).origin !== window.location.origin) return;
    measureArtwork(src).then((tone) => {
      if (tone) media.classList.toggle('asset-library-media-dark', tone === 'light');
    });
  };
  if (img.complete && img.naturalWidth) run();
  else img.addEventListener('load', run, { once: true });
}

function buildMedia(asset, { large = false } = {}) {
  const media = el('div', large ? 'asset-library-media asset-detail-media' : 'asset-library-media');
  if (asset.darkPreview) media.classList.add('asset-library-media-dark');
  // tiles keep the authored <picture> (moved, so layout view can still replace it)
  if (!large && asset.parts?.picture) {
    media.append(asset.parts.picture);
    const img = asset.parts.picture.querySelector('img');
    if (img) adaptBackground(media, img);
    return media;
  }
  // the detail view shows the original image; tiles use the (smaller) preview
  const original = !asset.isLink && IMAGE_EXT.includes(extension(asset.fileName)) ? asset.download : null;
  const src = large ? (asset.largePreview || original || asset.preview) : asset.preview;
  if (src) {
    const img = document.createElement('img');
    img.alt = large ? asset.title : '';
    if (!large) img.loading = 'lazy';
    img.decoding = 'async';
    // try each candidate once: preview, original, then a format placeholder
    const tried = new Set([src.href]);
    img.addEventListener('error', () => {
      const next = [asset.fallbackPreview, asset.preview, asset.download]
        .find((u) => u && !asset.isLink && IMAGE_EXT.includes(extension(u.pathname))
          && !tried.has(u.href));
      if (next) {
        tried.add(next.href);
        img.src = next.href;
      } else {
        showPlaceholder(media, asset);
      }
    });
    img.src = src.href;
    media.append(img);
    adaptBackground(media, img);
  } else {
    showPlaceholder(media, asset);
  }
  return media;
}

function detailUrl(asset) {
  return `${window.location.pathname}?asset=${encodeURIComponent(asset.slug)}`;
}

/**
 * Puts an authored cell into a wrapper. Empty cells (editor only) get a placeholder label on
 * the wrapper and stay clickable, so authors can type into them.
 */
function fieldWrapper(wrapper, cell, placeholder) {
  wrapper.append(cell);
  const update = () => {
    wrapper.classList.toggle('asset-library-field-empty', !wrapper.textContent.trim());
  };
  if (!cell.textContent.trim() || IN_EDITOR) {
    wrapper.dataset.placeholder = placeholder;
    update();
  }
  if (IN_EDITOR) {
    // the inline editor changes the text in place: hide / show the label as authors type
    new MutationObserver(update).observe(wrapper, { childList: true, subtree: true, characterData: true });
  }
  return wrapper;
}

/**
 * Builds a tile. `container` is a new <li> for grids the block renders itself, or the Asset
 * block element itself (kept, so layout view can select / move / delete it).
 */
function buildCard(asset, container = el('li')) {
  const li = container;
  li.classList.add('asset-library-card');
  if (IN_EDITOR) li.classList.add('asset-library-card-editing');
  const media = buildMedia(asset);
  if (asset.placeholder) {
    // editor only (placeholder tiles are hidden for visitors)
    li.classList.add('asset-library-placeholder-tile');
    media.append(el('span', 'asset-library-slot-hint', 'Drag an image from AEM Assets onto this placeholder'));
  }

  const body = el('div', 'asset-library-body');
  // authored cells are moved into wrappers (never decorated themselves) so they stay editable
  const title = el('div', 'asset-library-title');
  title.setAttribute('role', 'heading');
  title.setAttribute('aria-level', '3');
  if (asset.parts?.title) fieldWrapper(title, asset.parts.title, asset.title);
  else title.textContent = asset.title;
  body.append(title);
  if (asset.parts?.description) {
    body.append(fieldWrapper(el('div', 'asset-library-desc'), asset.parts.description, 'Add a description'));
  } else if (asset.description) {
    body.append(el('p', 'asset-library-desc', asset.description));
  }
  let link = null;
  if (!IN_EDITOR && !asset.placeholder) {
    // whole-tile link to the detail page (not in the editor, where clicks select content)
    link = el('a', 'asset-library-card-link');
    link.href = detailUrl(asset);
    link.setAttribute('aria-label', `${asset.title} – details`);
  }

  const meta = el('p', 'asset-library-meta');
  [asset.format, asset.dimensions, asset.size].filter(Boolean).forEach((m) => {
    meta.append(el('span', 'asset-library-pill', m));
  });
  if (meta.children.length) body.append(meta);
  if (asset.download && !asset.placeholder) body.append(buildDownload(asset));

  li.replaceChildren(...[link, media, body].filter(Boolean));
  return li;
}

/** Fills in file size (HEAD request, needs CORS) and pixel size (from the loaded image). */
function fillDetails(asset, media, rows) {
  const img = media.querySelector('img');
  const showDimensions = () => {
    if (!rows.dimensions.dd.textContent && img?.naturalWidth && img.src === asset.download?.href) {
      rows.dimensions.dd.textContent = `${img.naturalWidth} × ${img.naturalHeight} px`;
      rows.dimensions.row.hidden = false;
    }
  };
  if (img) {
    if (img.complete) showDimensions();
    else img.addEventListener('load', showDimensions);
  }
  if (!rows.size.dd.textContent && asset.download && !asset.isLink) {
    fetch(asset.download.href, { method: 'HEAD', mode: 'cors' })
      .then((resp) => {
        const size = formatSize(resp.headers.get('content-length'));
        if (resp.ok && size) {
          rows.size.dd.textContent = size;
          rows.size.row.hidden = false;
        }
      })
      .catch(() => {});
  }
}

function buildDetail(asset, assets, category) {
  const view = el('div', 'asset-detail');

  const crumbs = el('nav', 'asset-detail-breadcrumb');
  crumbs.setAttribute('aria-label', 'Breadcrumb');
  const back = el('a', '', category || 'All assets');
  back.href = window.location.pathname;
  crumbs.append(el('span', '', 'Asset Library'), back, el('span', '', asset.title));
  crumbs.lastChild.setAttribute('aria-current', 'page');

  const media = buildMedia(asset, { large: true });

  const info = el('div', 'asset-detail-info');
  if (category) info.append(el('p', 'asset-detail-eyebrow', category));
  info.append(el('h1', 'asset-detail-title', asset.title));
  if (asset.description) info.append(el('p', 'asset-detail-desc', asset.description));

  const dl = el('dl', 'asset-detail-specs');
  const rows = {};
  [['format', 'Format', asset.format || (asset.isLink ? 'Web link' : '')],
    ['dimensions', 'Dimensions', asset.dimensions],
    ['size', 'File size', asset.size],
    ['file', 'File name', asset.isLink ? '' : asset.fileName],
  ].forEach(([key, label, value]) => {
    const row = el('div', 'asset-detail-spec');
    const dd = el('dd', '', value);
    row.append(el('dt', '', label), dd);
    row.hidden = !value;
    rows[key] = { row, dd };
    dl.append(row);
  });
  info.append(dl);

  const actions = el('div', 'asset-detail-actions');
  if (asset.download) actions.append(buildDownload(asset, 'button asset-detail-download'));
  const backButton = el('a', 'button secondary', `Back to ${category || 'all assets'}`);
  backButton.href = window.location.pathname;
  actions.append(backButton);
  info.append(actions);

  const main = el('div', 'asset-detail-main');
  main.append(media, info);
  view.append(crumbs, main);

  const others = assets.filter((a) => a !== asset).slice(0, 4);
  if (others.length) {
    const more = el('section', 'asset-detail-more');
    more.append(el('h2', '', `More in ${category || 'the Asset Library'}`));
    const grid = el('ul', 'asset-library-grid');
    grid.append(...others.map((a) => buildCard(a)));
    more.append(grid);
    view.append(more);
  }

  fillDetails(asset, media, rows);
  return view;
}

/** Builds the request URL: GraphQL persisted query (;category=…) or service (?category=…). */
export function buildQueryUrl(endpoint, category) {
  const url = safeUrl(endpoint, window.location.href);
  if (!url) return null;
  if (category) {
    if (/\/graphql\/execute\.json\//.test(url.pathname)) {
      url.pathname = `${url.pathname.replace(/;category=[^;]*/, '')};category=${encodeURIComponent(category)}`;
    } else if (url.protocol !== 'blob:' && url.protocol !== 'data:') {
      url.searchParams.set('category', category);
    }
  }
  return url;
}

const CONFIG_KEYS = ['endpoint', 'category', 'search'];

/** Turns "NB-logo_dark-green.svg" into "NB logo dark green". */
function prettyName(name) {
  return name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
}

/** One asset from a link to a file (optionally with an image inside it). */
function linkItem(link, img, parts) {
  const href = link.href;
  const url = new URL(href, window.location.href);
  const linkText = link.textContent.trim();
  const name = fileName(url.pathname);
  const looksLikeUrl = !linkText || /^https?:\/\//.test(linkText) || linkText === name;
  const titleText = parts.title?.textContent.trim() || '';

  let previewUrl = img ? (img.currentSrc || img.src) : null;
  if (!previewUrl && url.pathname.startsWith('/content/dam/') && IMAGE_EXT.includes(extension(name))) {
    previewUrl = `${url.origin}${url.pathname}/_jcr_content/renditions/cq5dam.thumbnail.319.319.png`;
  }
  return {
    title: titleText || (looksLikeUrl ? prettyName(name) : linkText),
    description: parts.description?.textContent.trim() || '',
    fileName: name,
    downloadUrl: href,
    previewUrl,
    fallbackPreview: IMAGE_EXT.includes(extension(name)) ? href : null,
    parts,
  };
}

/**
 * One asset from an image on the page. Published images are served from the site's media
 * store (./media_<hash>.<ext>): the URL without parameters is the stored original; AVIF/WebP
 * copies are offered as PNG.
 */
function pictureItem(picture, parts) {
  const img = picture.querySelector('img');
  const url = new URL(img.getAttribute('src') || img.src, window.location.href);
  const titleText = parts.title?.textContent.trim() || img.alt.trim();
  const media = /\/media_[0-9a-f]+\.[a-z0-9]+$/i.test(url.pathname);
  let ext = extension(url.pathname).replace('jpeg', 'jpg');

  let downloadUrl = url.href;
  let detailUrl = url.href;
  let name = fileName(url.pathname);
  if (media) {
    const base = `${url.origin}${url.pathname}`;
    downloadUrl = base;
    if (['avif', 'webp'].includes(ext)) {
      downloadUrl = `${base}?format=png`;
      ext = 'png';
    }
    detailUrl = `${base}?width=1600&format=webply&optimize=medium`;
    name = `${toClassName(titleText) || 'asset'}.${ext}`;
  }
  const width = Number(img.getAttribute('width'));
  const height = Number(img.getAttribute('height'));
  return {
    title: titleText || (media ? 'Untitled asset' : prettyName(name)) || 'Image',
    description: parts.description?.textContent.trim() || '',
    fileName: name,
    format: ext,
    downloadUrl,
    largePreview: detailUrl,
    width: media && width ? width : null,
    height: media && height ? height : null,
    parts: { ...parts, picture },
  };
}

/** Wraps a bare <img> in a <picture> so it can be moved as one element. */
function asPicture(img) {
  if (img.parentElement?.tagName === 'PICTURE') return img.parentElement;
  const picture = document.createElement('picture');
  img.replaceWith(picture);
  picture.append(img);
  return picture;
}

/** Reads one asset from a row's cells (image or link first), or null. */
function rowItem(row) {
  const [assetCell, titleCell, descCell] = row?.children || [];
  if (!assetCell) return null;
  const link = assetCell.querySelector('a[href]');
  const img = [...assetCell.querySelectorAll('img')].find((i) => !i.closest('a'));
  if (!link && !img) return null;
  // in the editor, empty Title/Description cells stay visible so authors can type into them
  const keep = (cell) => cell && (IN_EDITOR || cell.textContent.trim());
  const parts = {
    title: keep(titleCell) ? titleCell : null,
    description: keep(descCell) ? descCell : null,
  };
  if (img && isPlaceholder(img)) {
    if (!IN_EDITOR) return { placeholder: true };
    return { ...pictureItem(asPicture(img), parts), title: 'New asset', placeholder: true };
  }
  return img ? pictureItem(asPicture(img), parts) : linkItem(link, link.querySelector('img'), parts);
}

/** Older pages: assets authored as rows of the Asset Library block itself. */
function authoredItems(block) {
  return [...block.children].map(rowItem).filter((item) => item && !(item.placeholder && !IN_EDITOR));
}

/** Moves an Asset block's wrapper into its section's grid (created before the first tile). */
function joinGrid(wrapper) {
  const section = wrapper?.parentElement;
  if (!section?.classList.contains('section')) return;
  let grid = section.querySelector(':scope > .asset-grid');
  if (!grid) {
    grid = el('div', 'asset-grid');
    wrapper.before(grid);
  }
  grid.append(wrapper);
}

/** Decorates one "Asset" block into a tile (used by blocks/asset). */
export function decorateAssetTile(block) {
  const wrapper = block.parentElement;
  joinGrid(wrapper);
  const item = rowItem(block.firstElementChild);
  if (!item || (item.placeholder && !IN_EDITOR)) {
    // nothing to show for visitors (empty block or an unused placeholder)
    if (!IN_EDITOR) wrapper?.classList.add('asset-hidden');
    return;
  }
  const asset = toAsset(item, window.location.href);
  asset.placeholder = !!item.placeholder;
  asset.slug = toClassName(asset.title) || 'asset';
  buildCard(asset, block);
  block.assetData = asset;
}

/** Resolves once every Asset block of the section is decorated (or after a timeout). */
function tilesReady(section) {
  return new Promise((resolve) => {
    const started = Date.now();
    const check = () => {
      const tiles = [...section.querySelectorAll('div.asset.block')];
      if (tiles.every((t) => t.dataset.blockStatus === 'loaded') || Date.now() - started > 15000) {
        resolve(tiles);
      } else {
        setTimeout(check, 50);
      }
    };
    check();
  });
}

/** Loads assets from the live service / GraphQL endpoint. */
async function loadAssets(queryUrl) {
  const resp = await fetch(queryUrl.href, { headers: { Accept: 'application/json' } });
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  const json = await resp.json();
  if (json.errors?.length && !json.data) throw new Error(json.errors[0].message);
  return (findItems(json.data || json) || []).map((item) => toAsset(item, queryUrl.origin));
}

/** Unique slugs for the detail-page URLs (?asset=<slug>), in page order. */
function assignSlugs(assets) {
  const used = new Set();
  assets.forEach((a) => {
    const base = toClassName(a.title) || toClassName(prettyName(a.fileName || '')) || 'asset';
    let slug = base;
    for (let i = 2; used.has(slug); i += 1) slug = `${base}-${i}`;
    used.add(slug);
    a.slug = slug;
  });
}

/** Editor-only how-to notes (never shown on the published site). */
function editorTips(controller) {
  const tips = el('div', 'asset-library-editor-tips');
  tips.setAttribute('role', 'note');
  const lines = controller ? [
    ['Add a tile', 'drag the “Asset” block from the Blocks library next to a tile, then drag an image from AEM Assets onto its placeholder.'],
    ['Remove a tile', 'select the tile, then use Delete (trash icon) in the block toolbar.'],
  ] : [
    ['Tiles', 'this block lists its own rows. New pages use one “Asset” block per tile, which you can delete from the block toolbar.'],
  ];
  lines.push(['Titles & descriptions', 'empty ones are filled from the AEM asset’s metadata when the library is synced; text you type is kept.']);
  lines.forEach(([label, value]) => {
    const p = el('p');
    p.append(el('strong', '', `${label}: `), value);
    tips.append(p);
  });
  return tips;
}

/** Shows the detail view for ?asset=<slug>; returns false when the asset doesn't exist. */
function showDetail({
  block, assets, requested, toolbar, status, grid,
}) {
  const pageTitle = document.querySelector('main h1')?.textContent.trim() || '';
  const asset = assets.find((a) => a.slug === requested);
  if (!asset) {
    const missing = el('p', 'asset-library-missing', 'This asset is no longer available. ');
    const back = el('a', '', `See all ${pageTitle || 'assets'}`);
    back.href = window.location.pathname;
    missing.append(back);
    block.prepend(missing);
    return false;
  }
  document.body.classList.add('asset-library-detail');
  block.closest('.section')?.classList.add('asset-library-detail-section');
  toolbar.remove();
  status.remove();
  grid?.remove();
  block.append(buildDetail(asset, assets, pageTitle));
  document.title = `${asset.title} – ${pageTitle} | Nature’s Bounty Brand Portal`;
  window.scrollTo(0, 0);
  return true;
}

/** Search box + count; entries are { asset, card } where card is the element to show/hide. */
function setupSearch({
  toolbar, status, entries, showSearch,
}) {
  const render = (term = '') => {
    const q = term.trim().toLowerCase();
    let shown = 0;
    entries.forEach(({ asset: a, card }) => {
      const match = !q || [a.title, a.description, a.format, ...a.tags].join(' ').toLowerCase().includes(q);
      card.hidden = !match;
      if (match) shown += 1;
    });
    if (!entries.length) status.textContent = 'No assets are available in this category yet.';
    else if (!shown) status.textContent = `No assets match “${term.trim()}”.`;
    else status.textContent = `${shown} ${shown === 1 ? 'asset' : 'assets'}`;
  };

  if (showSearch && entries.length) {
    const id = `asset-library-search-${Math.random().toString(36).slice(2, 8)}`;
    const label = el('label', 'asset-library-search-label', 'Search assets');
    label.htmlFor = id;
    const input = document.createElement('input');
    input.type = 'search';
    input.id = id;
    input.className = 'asset-library-search';
    input.placeholder = 'Search assets';
    input.autocomplete = 'off';
    input.addEventListener('input', () => render(input.value));
    toolbar.append(label, input);
  } else {
    toolbar.remove();
  }
  render();
}

export default async function decorate(block) {
  const config = readBlockConfig(block);
  // read authored content before the block is rebuilt
  const authored = authoredItems(block);
  const section = block.closest('.section');
  const controller = !authored.length && !!section?.querySelector('div.asset.block');
  const endpoint = config.endpoint || portalConfig.assetService || '';
  const category = authored.length || controller ? '' : (config.category || '');
  const showSearch = String(config.search ?? 'true').toLowerCase() !== 'false';

  const toolbar = el('div', 'asset-library-toolbar');
  const status = el('p', 'asset-library-status');
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  const grid = controller ? null : el('ul', 'asset-library-grid');
  block.replaceChildren(...[toolbar, status, grid].filter(Boolean));
  if (IN_EDITOR) block.prepend(editorTips(controller));

  document.body.classList.remove('asset-library-detail');
  const requested = IN_EDITOR ? null : new URLSearchParams(window.location.search).get('asset');

  if (controller) {
    // the Asset tiles decorate after this block: finish once they are ready, without
    // holding up the page (blocks of a section load one after another)
    tilesReady(section).then((tiles) => {
      if (!block.isConnected) return;
      const entries = tiles
        .filter((t) => t.assetData && !t.assetData.placeholder)
        .map((t) => ({ asset: t.assetData, card: t.parentElement, tile: t }));
      const assets = entries.map((e) => e.asset);
      assignSlugs(assets);
      entries.forEach(({ asset, tile }) => {
        const link = tile.querySelector('a.asset-library-card-link');
        if (link) link.href = detailUrl(asset);
      });
      if (requested && showDetail({
        block, assets, requested, toolbar, status, grid,
      })) return;
      setupSearch({
        toolbar, status, entries, showSearch,
      });
    });
    return;
  }

  let assets = [];
  const queryUrl = authored.length ? null : buildQueryUrl(endpoint, category);
  if (authored.length || !queryUrl) {
    assets = authored.map((item) => {
      const asset = toAsset(item, window.location.href);
      asset.placeholder = !!item.placeholder;
      return asset;
    });
  } else {
    block.classList.add('asset-library-loading');
    status.textContent = 'Loading assets…';
    try {
      assets = await loadAssets(queryUrl);
    } catch (e) {
      block.classList.remove('asset-library-loading');
      block.classList.add('asset-library-error');
      status.textContent = 'The assets could not be loaded right now. Please try again later.';
      // eslint-disable-next-line no-console
      console.error('asset-library: failed to load assets', e);
      return;
    }
    block.classList.remove('asset-library-loading');
  }

  // filter on the client too, in case the source returns every category
  const wanted = category.toLowerCase();
  if (wanted) {
    assets = assets.filter((a) => !a.categories.length || a.categories.includes(wanted));
  }
  const real = assets.filter((a) => !a.placeholder);
  assignSlugs(real);

  if (requested && showDetail({
    block, assets: real, requested, toolbar, status, grid,
  })) return;

  // build every tile once; search only shows/hides them (authored elements stay in place)
  const entries = real.map((a) => ({ asset: a, card: buildCard(a) }));
  grid.replaceChildren(...entries.map(({ card }) => card),
    ...assets.filter((a) => a.placeholder).map((a) => buildCard(a)));
  setupSearch({
    toolbar, status, entries, showSearch,
  });
}
