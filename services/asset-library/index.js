/*
 * Brand portal asset-library service — Adobe App Builder web action (Node 18+).
 *
 * GET ?category=Logos
 *
 * Searches AEM Assets (author, QueryBuilder) with a technical account for assets that are
 *   - under ASSET_ROOT,
 *   - tagged with the category tag AND the public tag,
 *   - published (last replication action = Activate),
 * and returns their public URLs on AEM publish. No Dynamic Media required.
 *
 * Response: { items: [{ id, title, description, fileName, format, size, width, height,
 *                       previewUrl, downloadUrl }] }
 *
 * Inputs (app.config.yaml → environment / .env; never commit secrets):
 *   AUTHOR_HOST          https://author-pXXXX-eYYYY.adobeaemcloud.com
 *   PUBLISH_HOST         https://publish-pXXXX-eYYYY.adobeaemcloud.com (or the CDN domain)
 *   ASSET_ROOT           DAM folder to search, e.g. /content/dam/brandportal
 *   PUBLIC_TAG           tag ID of the public tag, e.g. brandportal:access/public
 *   CATEGORY_TAGS        JSON map category → tag ID, e.g. {"Logos":"brandportal:category/logos"}
 *   TECH_CLIENT_ID       OAuth Server-to-Server credential client ID
 *   TECH_CLIENT_SECRET   OAuth Server-to-Server credential client secret
 *   TECH_SCOPES          scopes of the Server-to-Server credential (comma separated)
 *   ALLOWED_ORIGINS      comma separated portal origins allowed to call the service
 *   PREVIEW_RENDITION    optional, default cq5dam.thumbnail.319.319.png
 *   IMS_HOST             optional, default https://ims-na1.adobelogin.com
 */

const DEFAULT_RENDITION = 'cq5dam.thumbnail.319.319.png';
const MAX_RESULTS = 200;

let techToken = null; // { token, expires }

function corsHeaders(params) {
  const origin = params.__ow_headers?.origin || '';
  const allowed = String(params.ALLOWED_ORIGINS || '').split(',').map((o) => o.trim()).filter(Boolean);
  if (!origin || !allowed.includes(origin)) return {};
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Headers': 'Accept',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    Vary: 'Origin',
  };
}

function reply(params, statusCode, body, extra = {}) {
  return {
    statusCode,
    headers: { 'Content-Type': 'application/json', ...corsHeaders(params), ...extra },
    body,
  };
}

async function getTechToken(params) {
  if (techToken && techToken.expires > Date.now() + 60000) return techToken.token;
  const resp = await fetch(`${params.IMS_HOST || 'https://ims-na1.adobelogin.com'}/ims/token/v3`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: params.TECH_CLIENT_ID,
      client_secret: params.TECH_CLIENT_SECRET,
      scope: params.TECH_SCOPES,
    }),
  });
  if (!resp.ok) throw new Error(`IMS token request failed: ${resp.status}`);
  const json = await resp.json();
  techToken = { token: json.access_token, expires: Date.now() + (json.expires_in || 3600) * 1000 };
  return techToken.token;
}

function first(value) {
  return Array.isArray(value) ? value[0] : value;
}

/** Encodes each path segment, keeping the slashes. */
function encodePath(path) {
  return path.split('/').map((s) => encodeURIComponent(s)).join('/');
}

function toItem(hit, publishHost, rendition) {
  const path = hit['jcr:path'] || '';
  const meta = hit['jcr:content']?.metadata || {};
  const name = path.split('/').pop();
  const format = first(meta['dc:format']) || '';
  const url = `${publishHost}${encodePath(path)}`;
  return {
    id: path,
    title: first(meta['dc:title']) || name,
    description: first(meta['dc:description']) || '',
    fileName: name,
    format,
    size: Number(meta['dam:size']) || null,
    width: Number(first(meta['tiff:ImageWidth'] ?? meta['exif:PixelXDimension'])) || null,
    height: Number(first(meta['tiff:ImageLength'] ?? meta['exif:PixelYDimension'])) || null,
    previewUrl: format.startsWith('image/') ? `${url}/_jcr_content/renditions/${rendition}` : null,
    downloadUrl: url,
  };
}

/** Builds the QueryBuilder request: category tag AND public tag, published assets only. */
function buildQuery(params, categoryTag) {
  return new URLSearchParams({
    path: params.ASSET_ROOT,
    type: 'dam:Asset',
    '1_tagid': categoryTag,
    '1_tagid.property': 'jcr:content/metadata/cq:tags',
    '2_tagid': params.PUBLIC_TAG,
    '2_tagid.property': 'jcr:content/metadata/cq:tags',
    '3_property': 'jcr:content/cq:lastReplicationAction',
    '3_property.value': 'Activate',
    orderby: '@jcr:content/metadata/dc:title',
    'p.limit': String(MAX_RESULTS),
    'p.hits': 'full',
    'p.nodedepth': '2',
    'p.guessTotal': 'true',
  });
}

async function main(params) {
  const method = String(params.__ow_method || 'get').toLowerCase();
  if (method === 'options') return reply(params, 204, '');
  if (method !== 'get') return reply(params, 405, { error: 'method not allowed' });

  const required = ['AUTHOR_HOST', 'PUBLISH_HOST', 'ASSET_ROOT', 'PUBLIC_TAG', 'CATEGORY_TAGS', 'TECH_CLIENT_ID', 'TECH_CLIENT_SECRET', 'TECH_SCOPES'];
  if (required.some((k) => !params[k])) return reply(params, 500, { error: 'service not configured' });
  if (!String(params.ASSET_ROOT).startsWith('/content/dam/')) return reply(params, 500, { error: 'service not configured' });

  let categoryTags;
  try {
    categoryTags = typeof params.CATEGORY_TAGS === 'string' ? JSON.parse(params.CATEGORY_TAGS) : params.CATEGORY_TAGS;
  } catch (e) {
    return reply(params, 500, { error: 'service not configured' });
  }
  const category = String(params.category || '').trim().toLowerCase();
  const categoryTag = Object.entries(categoryTags).find(([name]) => name.toLowerCase() === category)?.[1];
  if (!categoryTag) return reply(params, 400, { error: 'unknown category' });

  const author = String(params.AUTHOR_HOST).replace(/\/+$/, '');
  const publish = String(params.PUBLISH_HOST).replace(/\/+$/, '');

  try {
    const token = await getTechToken(params);
    const resp = await fetch(`${author}/bin/querybuilder.json?${buildQuery(params, categoryTag)}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
    });
    if (!resp.ok) throw new Error(`QueryBuilder failed: ${resp.status}`);
    const json = await resp.json();
    const rendition = params.PREVIEW_RENDITION || DEFAULT_RENDITION;
    const items = (json.hits || []).map((hit) => toItem(hit, publish, rendition));
    return reply(params, 200, { items }, { 'Cache-Control': 'public, max-age=300' });
  } catch (e) {
    return reply(params, 502, { error: 'asset search failed' });
  }
}

exports.main = main;
exports.buildQuery = buildQuery;
