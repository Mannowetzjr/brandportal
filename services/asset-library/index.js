/*
 * Brand portal asset-library service — Adobe App Builder web action (Node 18+).
 *
 * GET ?category=Logos   [Authorization: Bearer <visitor IMS token>]
 *
 * - Without a visitor token: searches AEM Assets (Dynamic Media with OpenAPI) with the technical
 *   account and returns only approved assets that carry the PUBLIC tag.
 * - With a visitor token: runs the same search with the visitor's own token, so AEM applies its
 *   access rules for that visitor; nothing is filtered here.
 *
 * Response: { items: [{ id, title, description, fileName, format, size, width, height,
 *                       previewUrl, downloadUrl, restricted }], signedIn }
 *
 * Inputs (app.config.yaml → environment / .env; never commit secrets):
 *   DELIVERY_HOST        https://delivery-pXXXX-eYYYY.adobeaemcloud.com
 *   PORTAL_CLIENT_ID     client ID of the portal's OAuth Single-Page App credential (API key for visitor tokens)
 *   TECH_CLIENT_ID       OAuth Server-to-Server credential client ID
 *   TECH_CLIENT_SECRET   OAuth Server-to-Server credential client secret
 *   TECH_SCOPES          scopes of the Server-to-Server credential (comma separated)
 *   PUBLIC_TAG_ID        tag ID (UUID) of the "public" access tag
 *   CATEGORY_TAGS        JSON map of category name → tag ID, e.g. {"Logos":"…","Imagery":"…"}
 *   TAG_FIELD            optional, default assetMetadata.xcm:keywords.tagId
 *   ALLOWED_ORIGINS      comma separated portal origins allowed to call the service
 *   IMS_HOST             optional, default https://ims-na1.adobelogin.com
 */

const DEFAULT_TAG_FIELD = 'assetMetadata.xcm:keywords.tagId';
const PAGE_SIZE = 100;
const MAX_PAGES = 5;

let techToken = null; // { token, expires }

function corsHeaders(params) {
  const origin = params.__ow_headers?.origin || '';
  const allowed = String(params.ALLOWED_ORIGINS || '').split(',').map((o) => o.trim()).filter(Boolean);
  if (!origin || !allowed.includes(origin)) return {};
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Headers': 'Authorization, Accept',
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
  const form = new URLSearchParams({
    grant_type: 'client_credentials',
    client_id: params.TECH_CLIENT_ID,
    client_secret: params.TECH_CLIENT_SECRET,
    scope: params.TECH_SCOPES,
  });
  const resp = await fetch(`${params.IMS_HOST || 'https://ims-na1.adobelogin.com'}/ims/token/v3`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form,
  });
  if (!resp.ok) throw new Error(`IMS token request failed: ${resp.status}`);
  const json = await resp.json();
  techToken = { token: json.access_token, expires: Date.now() + (json.expires_in || 3600) * 1000 };
  return techToken.token;
}

function seoName(name) {
  return (name || 'asset').replace(/\.[^.]+$/, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'asset';
}

function first(value) {
  return Array.isArray(value) ? value[0] : value;
}

function toItem(hit, host, publicTagId, signedIn) {
  const repo = hit.repositoryMetadata || {};
  const meta = hit.assetMetadata || {};
  const id = hit.assetId;
  const name = repo['repo:name'] || '';
  const format = repo['dc:format'] || '';
  const keywords = Array.isArray(meta['xcm:keywords']) ? meta['xcm:keywords'] : [];
  const isPublic = keywords.some((k) => k?.tagId === publicTagId || k?.ancestorIds?.includes?.(publicTagId));
  const safeId = /^[\w:.-]+$/.test(id || '') ? id : encodeURIComponent(id || '');
  const base = `${host}/adobe/assets/${safeId}`;
  return {
    id,
    title: first(meta['dc:title']) || name,
    description: first(meta['dc:description']) || '',
    fileName: name,
    format,
    size: repo['repo:size'] || null,
    width: meta['tiff:ImageWidth'] || meta['exif:PixelXDimension'] || null,
    height: meta['tiff:ImageLength'] || meta['exif:PixelYDimension'] || null,
    previewUrl: format.startsWith('image/') ? `${base}/as/${seoName(name)}.webp?width=640` : null,
    downloadUrl: `${base}/original/as/${encodeURIComponent(name || 'asset')}`,
    restricted: signedIn && !isPublic,
  };
}

async function search(params, { token, apiKey, query }) {
  const results = [];
  let cursor;
  for (let page = 0; page < MAX_PAGES; page += 1) {
    const body = {
      query,
      limit: PAGE_SIZE,
      sort: [{ field: 'repositoryMetadata.repo:name', order: 'ASC' }],
      ...(cursor ? { cursor } : {}),
    };
    // eslint-disable-next-line no-await-in-loop
    const resp = await fetch(`${params.DELIVERY_HOST}/adobe/assets/search`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'X-Api-Key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
    });
    if (!resp.ok) {
      const err = new Error(`search failed: ${resp.status}`);
      err.status = resp.status;
      throw err;
    }
    // eslint-disable-next-line no-await-in-loop
    const json = await resp.json();
    results.push(...(json.hits?.results || []));
    cursor = json.cursor;
    if (!cursor || !(json.hits?.results || []).length) break;
  }
  return results;
}

async function main(params) {
  const method = String(params.__ow_method || 'get').toLowerCase();
  if (method === 'options') return reply(params, 204, '');
  if (method !== 'get') return reply(params, 405, { error: 'method not allowed' });

  const required = ['DELIVERY_HOST', 'PUBLIC_TAG_ID', 'CATEGORY_TAGS', 'TECH_CLIENT_ID', 'TECH_CLIENT_SECRET', 'TECH_SCOPES', 'PORTAL_CLIENT_ID'];
  const missing = required.filter((k) => !params[k]);
  if (missing.length) return reply(params, 500, { error: 'service not configured' });

  let categoryTags;
  try {
    categoryTags = typeof params.CATEGORY_TAGS === 'string' ? JSON.parse(params.CATEGORY_TAGS) : params.CATEGORY_TAGS;
  } catch (e) {
    return reply(params, 500, { error: 'service not configured' });
  }
  const category = String(params.category || '').trim();
  const categoryTag = Object.entries(categoryTags)
    .find(([name]) => name.toLowerCase() === category.toLowerCase())?.[1];
  if (!categoryTag) return reply(params, 400, { error: 'unknown category' });

  const tagField = params.TAG_FIELD || DEFAULT_TAG_FIELD;
  const host = String(params.DELIVERY_HOST).replace(/\/+$/, '');
  const auth = params.__ow_headers?.authorization || '';
  const visitorToken = /^Bearer\s+(\S+)$/i.exec(auth)?.[1] || null;

  const query = [{ term: { [tagField]: [categoryTag] } }];
  let token;
  let apiKey;
  if (visitorToken) {
    token = visitorToken;
    apiKey = params.PORTAL_CLIENT_ID;
  } else {
    query.push({ term: { [tagField]: [params.PUBLIC_TAG_ID] } });
    apiKey = params.TECH_CLIENT_ID;
    try {
      token = await getTechToken(params);
    } catch (e) {
      return reply(params, 502, { error: 'upstream authentication failed' });
    }
  }

  try {
    const hits = await search({ ...params, DELIVERY_HOST: host }, { token, apiKey, query });
    const items = hits.map((hit) => toItem(hit, host, params.PUBLIC_TAG_ID, !!visitorToken));
    return reply(params, 200, { items, signedIn: !!visitorToken }, {
      'Cache-Control': visitorToken ? 'private, no-store' : 'public, max-age=300',
    });
  } catch (e) {
    if (visitorToken && (e.status === 401 || e.status === 403)) {
      return reply(params, 401, { error: 'sign in again' }, { 'Cache-Control': 'no-store' });
    }
    return reply(params, 502, { error: 'asset search failed' });
  }
}

exports.main = main;
