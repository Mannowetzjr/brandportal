/**
 * Asset Library — lists downloadable brand assets loaded live from AEM Assets.
 *
 * Default source: the asset-library service (services/asset-library), which searches
 * AEM Assets (Dynamic Media with OpenAPI). Visitors who are not signed in get assets tagged
 * as public; signed-in visitors (Adobe accounts) get what AEM's access rules allow them.
 *
 * Authoring (key / value rows):
 *   Category | Logos      (sent to the service as ?category=Logos)
 *   Endpoint | <url>      (optional — overrides assetService in scripts/portal-config.js;
 *                          an AEM GraphQL persisted query URL also works)
 *   Search   | true       (optional — show the search box, default true)
 *
 * Service response: { items: [{ id, title, description, format, size, width, height,
 *   previewUrl, downloadUrl, fileName, restricted }] }. GraphQL responses (first `items` list
 *   under `data`, with an `asset` reference holding _publishUrl/_dynamicUrl) are also understood.
 */
import { readBlockConfig } from '../../scripts/aem.js';
import portalConfig from '../../scripts/portal-config.js';
import { initIms, getAccessToken, signIn } from '../../scripts/ims.js';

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
    : /\b(reversed|cream|white|inverse|for dark backgrounds?)\b/i.test(`${title} ${description}`);
  const width = item.width || ref.width;
  const height = item.height || ref.height;

  return {
    title,
    description,
    darkPreview,
    restricted: !!item.restricted,
    fileName: name,
    categories: list(item.category || item.categories),
    tags: list(item.tags || item.keywords),
    download,
    preview,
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

/** Fetches a protected delivery URL with the visitor's token. */
async function fetchBlob(url, token) {
  const resp = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  return resp.blob();
}

function showPlaceholder(media, asset) {
  media.querySelector('img')?.remove();
  media.classList.add('asset-library-media-placeholder');
  media.textContent = asset.format || 'FILE';
}

function buildCard(asset, token) {
  const li = el('li', 'asset-library-card');
  const secured = asset.restricted && token;

  const media = el('div', 'asset-library-media');
  if (asset.darkPreview) media.classList.add('asset-library-media-dark');
  if (asset.preview) {
    const img = document.createElement('img');
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.addEventListener('error', () => showPlaceholder(media, asset));
    media.append(img);
    if (secured) {
      fetchBlob(asset.preview.href, token)
        .then((blob) => { img.src = URL.createObjectURL(blob); })
        .catch(() => showPlaceholder(media, asset));
    } else {
      img.src = asset.preview.href;
    }
  } else {
    showPlaceholder(media, asset);
  }

  const body = el('div', 'asset-library-body');
  body.append(el('h3', 'asset-library-title', asset.title));
  if (asset.description) body.append(el('p', 'asset-library-desc', asset.description));

  const meta = el('p', 'asset-library-meta');
  [asset.format, asset.dimensions, asset.size].filter(Boolean).forEach((m) => {
    meta.append(el('span', 'asset-library-pill', m));
  });
  if (asset.restricted) meta.append(el('span', 'asset-library-pill asset-library-pill-restricted', 'Restricted'));
  if (meta.children.length) body.append(meta);

  if (asset.download) {
    const a = el('a', 'button asset-library-download', 'Download');
    a.href = asset.download.href;
    a.setAttribute('download', asset.fileName || '');
    a.setAttribute('aria-label', `Download ${asset.title}`);
    if (secured) {
      // restricted files need the visitor's token, so download them through fetch
      a.addEventListener('click', async (e) => {
        e.preventDefault();
        if (a.getAttribute('aria-busy') === 'true') return;
        a.setAttribute('aria-busy', 'true');
        a.textContent = 'Preparing…';
        try {
          const blob = await fetchBlob(asset.download.href, token);
          const tmp = document.createElement('a');
          tmp.href = URL.createObjectURL(blob);
          tmp.download = asset.fileName || 'download';
          document.body.append(tmp);
          tmp.click();
          tmp.remove();
          setTimeout(() => URL.revokeObjectURL(tmp.href), 60000);
          a.textContent = 'Download';
        } catch (err) {
          a.textContent = 'Download failed – try again';
        } finally {
          a.removeAttribute('aria-busy');
        }
      });
    } else if (asset.download.origin !== window.location.origin) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
    body.append(a);
  }

  li.append(media, body);
  return li;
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

function signInPrompt(message) {
  const box = el('div', 'asset-library-signin');
  box.append(el('p', '', message));
  const button = el('button', 'button secondary', 'Sign in');
  button.type = 'button';
  button.addEventListener('click', () => signIn());
  box.append(button);
  return box;
}

export default async function decorate(block) {
  const config = readBlockConfig(block);
  const endpoint = config.endpoint || portalConfig.assetService || '';
  const category = config.category || '';
  const showSearch = String(config.search ?? 'true').toLowerCase() !== 'false';

  const notice = el('div', 'asset-library-notice');
  const toolbar = el('div', 'asset-library-toolbar');
  const status = el('p', 'asset-library-status');
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  const grid = el('ul', 'asset-library-grid');
  block.replaceChildren(notice, toolbar, status, grid);

  const queryUrl = buildQueryUrl(endpoint, category);
  if (!queryUrl) {
    block.classList.add('asset-library-unconfigured');
    status.textContent = 'This asset library is being connected to AEM Assets. Please check back soon.';
    return;
  }

  block.classList.add('asset-library-loading');
  status.textContent = 'Loading assets…';

  const ims = await initIms();
  const token = await getAccessToken();
  if (ims && !token) {
    notice.append(signInPrompt('Sign in with your Adobe account to see all assets available to you.'));
  }

  let assets = [];
  try {
    const headers = { Accept: 'application/json' };
    if (token && queryUrl.protocol === 'https:') headers.Authorization = `Bearer ${token}`;
    const resp = await fetch(queryUrl.href, { headers });
    if (resp.status === 401 && token) {
      block.classList.remove('asset-library-loading');
      status.textContent = '';
      notice.replaceChildren(signInPrompt('Your session has expired. Please sign in again to see your assets.'));
      return;
    }
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const json = await resp.json();
    if (json.errors?.length && !json.data) throw new Error(json.errors[0].message);
    assets = (findItems(json.data || json) || []).map((item) => toAsset(item, queryUrl.origin));
  } catch (e) {
    block.classList.remove('asset-library-loading');
    block.classList.add('asset-library-error');
    status.textContent = 'The assets could not be loaded right now. Please try again later.';
    // eslint-disable-next-line no-console
    console.error('asset-library: failed to load assets', e);
    return;
  }
  block.classList.remove('asset-library-loading');

  // filter on the client too, in case the source returns every category
  const wanted = category.toLowerCase();
  if (wanted) {
    assets = assets.filter((a) => !a.categories.length || a.categories.includes(wanted));
  }

  const render = (term = '') => {
    const q = term.trim().toLowerCase();
    const shown = assets.filter((a) => !q
      || [a.title, a.description, a.format, ...a.tags].join(' ').toLowerCase().includes(q));
    grid.replaceChildren(...shown.map((a) => buildCard(a, token)));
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
