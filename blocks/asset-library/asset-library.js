/**
 * Asset Library — lists downloadable brand assets fetched live from AEM Assets
 * through an AEM GraphQL persisted query (Content Fragments referencing DAM assets).
 *
 * Authoring (key / value rows):
 *   Endpoint | https://publish-pXXXX-eYYYY.adobeaemcloud.com/graphql/execute.json/<config>/<query>
 *   Category | Logos            (optional — sent as the `category` query variable and filtered on)
 *   Search   | true             (optional — show the search box, default true)
 *
 * Expected response: the first `items` list under `data` (e.g. data.brandAssetList.items).
 * Each item may provide: title, description (string or { plaintext }), category, tags,
 * previewBackground ('light' | 'dark'), and a DAM reference in `asset` / `file` / `image` with _publishUrl, _dynamicUrl,
 * _path, mimeType, format, size, width, height.
 */
import { readBlockConfig } from '../../scripts/aem.js';

const IMAGE_EXT = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'avif', 'svg', 'tif', 'tiff'];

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

/** Finds the first `items` array anywhere under the GraphQL `data` object. */
function findItems(node) {
  if (!node || typeof node !== 'object') return null;
  if (Array.isArray(node.items)) return node.items;
  if (Array.isArray(node)) return node;
  return Object.values(node).reduce((found, child) => found || findItems(child), null);
}

/** Normalises one GraphQL item into what the card needs. */
function toAsset(item, base) {
  const ref = item.asset || item.file || item.image || item.reference || item;
  const path = ref._path || item._path || '';
  const download = safeUrl(ref._publishUrl || ref._authorUrl || ref.url, base);
  const ext = extension(download?.pathname || path);
  const mime = text(ref.mimeType || ref.format || item.mimeType);
  const isImage = mime.startsWith('image/') || IMAGE_EXT.includes(ext);

  let preview = null;
  const dynamic = safeUrl(ref._dynamicUrl, base);
  if (dynamic) {
    dynamic.searchParams.set('width', '640');
    dynamic.searchParams.set('preferwebp', 'true');
    preview = dynamic;
  } else if (isImage) {
    preview = download;
  }
  const thumb = safeUrl(item.thumbnail?._publishUrl || item.thumbnail?._dynamicUrl || item.thumbnail, base);
  if (thumb) preview = thumb;

  const format = (mime.includes('/') ? mime.split('/').pop().replace(/^svg\+xml$/, 'svg').replace(/^vnd\..*$/, ext) : mime) || ext;

  const title = text(item.title) || text(item.name) || fileName(path) || 'Untitled asset';
  const description = text(item.description);
  const bg = text(item.previewBackground).toLowerCase();
  const darkPreview = bg ? bg === 'dark'
    : /\b(reversed|cream|white|inverse|for dark backgrounds?)\b/i.test(`${title} ${description}`);

  return {
    title,
    description,
    darkPreview,
    categories: list(item.category || item.categories),
    tags: list(item.tags || item.keywords),
    download,
    preview,
    format: format ? format.toUpperCase() : '',
    size: formatSize(ref.size || ref.fileSize || item.size),
    dimensions: ref.width && ref.height ? `${ref.width} × ${ref.height}` : '',
  };
}

function el(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

function buildCard(asset) {
  const li = el('li', 'asset-library-card');

  const media = el('div', 'asset-library-media');
  if (asset.darkPreview) media.classList.add('asset-library-media-dark');
  if (asset.preview) {
    const img = document.createElement('img');
    img.src = asset.preview.href;
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.addEventListener('error', () => {
      img.remove();
      media.classList.add('asset-library-media-placeholder');
      media.textContent = asset.format || 'FILE';
    });
    media.append(img);
  } else {
    media.classList.add('asset-library-media-placeholder');
    media.textContent = asset.format || 'FILE';
  }

  const body = el('div', 'asset-library-body');
  body.append(el('h3', 'asset-library-title', asset.title));
  if (asset.description) body.append(el('p', 'asset-library-desc', asset.description));

  const meta = el('p', 'asset-library-meta');
  [asset.format, asset.dimensions, asset.size].filter(Boolean).forEach((m) => {
    meta.append(el('span', 'asset-library-pill', m));
  });
  if (meta.children.length) body.append(meta);

  if (asset.download) {
    const a = el('a', 'button asset-library-download', 'Download');
    a.href = asset.download.href;
    a.setAttribute('download', '');
    a.setAttribute('aria-label', `Download ${asset.title}`);
    if (asset.download.origin !== window.location.origin) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
    body.append(a);
  }

  li.append(media, body);
  return li;
}

/** Builds the persisted-query URL, adding the category variable (;category=…). */
export function buildQueryUrl(endpoint, category) {
  const url = safeUrl(endpoint, window.location.href);
  if (!url) return null;
  if (category && /\/graphql\/execute\.json\//.test(url.pathname)) {
    url.pathname = `${url.pathname.replace(/;category=[^;]*/, '')};category=${encodeURIComponent(category)}`;
  }
  return url;
}

export default async function decorate(block) {
  const config = readBlockConfig(block);
  const endpoint = config.endpoint || '';
  const category = config.category || '';
  const showSearch = String(config.search ?? 'true').toLowerCase() !== 'false';

  const toolbar = el('div', 'asset-library-toolbar');
  const status = el('p', 'asset-library-status');
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  const grid = el('ul', 'asset-library-grid');
  block.replaceChildren(toolbar, status, grid);

  const queryUrl = buildQueryUrl(endpoint, category);
  if (!queryUrl) {
    block.classList.add('asset-library-unconfigured');
    status.textContent = 'This asset library is being connected to AEM Assets. Please check back soon.';
    return;
  }

  block.classList.add('asset-library-loading');
  status.textContent = 'Loading assets…';

  let assets = [];
  try {
    const resp = await fetch(queryUrl.href, { headers: { Accept: 'application/json' } });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const json = await resp.json();
    if (json.errors?.length && !json.data) throw new Error(json.errors[0].message);
    assets = (findItems(json.data) || []).map((item) => toAsset(item, queryUrl.origin));
  } catch (e) {
    block.classList.remove('asset-library-loading');
    block.classList.add('asset-library-error');
    status.textContent = 'The assets could not be loaded right now. Please try again later.';
    // eslint-disable-next-line no-console
    console.error('asset-library: failed to load assets', e);
    return;
  }
  block.classList.remove('asset-library-loading');

  // filter on the client too, in case the query returns every category
  const wanted = category.toLowerCase();
  if (wanted) {
    assets = assets.filter((a) => !a.categories.length || a.categories.includes(wanted));
  }

  const render = (term = '') => {
    const q = term.trim().toLowerCase();
    const shown = assets.filter((a) => !q
      || [a.title, a.description, a.format, ...a.tags].join(' ').toLowerCase().includes(q));
    grid.replaceChildren(...shown.map(buildCard));
    if (!assets.length) status.textContent = 'No assets are available in this category yet.';
    else if (!shown.length) status.textContent = `No assets match “${term.trim()}”.`;
    else status.textContent = `${shown.length} ${shown.length === 1 ? 'asset' : 'assets'}`;
  };

  if (showSearch && assets.length) {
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
