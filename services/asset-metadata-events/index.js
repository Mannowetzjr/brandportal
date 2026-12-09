/*
 * AEM Assets event receiver — Adobe App Builder web action (Node 18+, raw-http).
 *
 * Registered in Adobe Developer Console as the webhook of an "AEM Assets" event subscription
 * (event: asset metadata updated). For each event about an asset under ASSET_ROOT it starts the
 * GitHub workflow .github/workflows/asset-metadata-sync.yml for that asset
 * (repository_dispatch "asset-metadata-changed"), which updates and publishes the Asset Library
 * tiles that use it.
 *
 * Inputs (app.config.yaml → environment; never commit secrets):
 *   GITHUB_REPO     owner/repo, e.g. Mannowetzjr/brandportal
 *   GITHUB_TOKEN    fine-grained token for that repo with "Contents: read and write"
 *   ASSET_ROOT      optional, only assets below this DAM path (e.g. /content/dam/Nature's Bounty)
 *   EVENT_TYPES     optional, comma separated (default: metadata updated / asset updated events)
 */
const crypto = require('crypto');

const DEFAULT_TYPES = ['aem.assets.asset.metadata_updated', 'aem.assets.asset.updated'];
const keyCache = new Map();

function headers(params) {
  return Object.fromEntries(Object.entries(params.__ow_headers || {}).map(([k, v]) => [k.toLowerCase(), v]));
}

function rawBody(params) {
  const body = params.__ow_body || '';
  // raw-http actions receive the body base64-encoded unless it is plain text
  try {
    const decoded = Buffer.from(body, 'base64').toString('utf8');
    if (decoded.trim().startsWith('{')) return decoded;
  } catch (e) { /* not base64 */ }
  return body;
}

async function publicKey(path) {
  if (!/^\/[\w./-]+\.pem$/.test(path || '')) throw new Error('invalid key path');
  if (!keyCache.has(path)) {
    const resp = await fetch(`https://static.adobeioevents.com${path}`);
    if (!resp.ok) throw new Error(`public key ${resp.status}`);
    keyCache.set(path, await resp.text());
  }
  return keyCache.get(path);
}

/** Adobe I/O Events signs each delivery with two RSA-SHA256 signatures; one must match. */
async function verified(h, body) {
  const pairs = [
    [h['x-adobe-digital-signature-1'], h['x-adobe-public-key1-path']],
    [h['x-adobe-digital-signature-2'], h['x-adobe-public-key2-path']],
  ].filter(([sig, path]) => sig && path);
  for (const [sig, path] of pairs) {
    try {
      // eslint-disable-next-line no-await-in-loop
      const key = await publicKey(path);
      if (crypto.createVerify('RSA-SHA256').update(body).verify(key, sig, 'base64')) return true;
    } catch (e) { /* try the other key */ }
  }
  return false;
}

function assetPathOf(event) {
  const data = event?.data || {};
  return data.repositoryMetadata?.['repo:path'] || data.assetMetadata?.['repo:path']
    || data.path || data.assetPath || event?.path || '';
}

async function main(params) {
  const method = String(params.__ow_method || 'get').toLowerCase();
  // registration handshake
  if (method === 'get' && params.challenge) {
    return { statusCode: 200, headers: { 'Content-Type': 'application/json' }, body: { challenge: params.challenge } };
  }
  if (method !== 'post') return { statusCode: 405, body: { error: 'method not allowed' } };
  if (!params.GITHUB_REPO || !params.GITHUB_TOKEN) return { statusCode: 500, body: { error: 'not configured' } };

  const body = rawBody(params);
  if (!(await verified(headers(params), body))) return { statusCode: 401, body: { error: 'invalid signature' } };

  let event;
  try {
    event = JSON.parse(body);
  } catch (e) {
    return { statusCode: 400, body: { error: 'invalid body' } };
  }
  const types = String(params.EVENT_TYPES || DEFAULT_TYPES.join(',')).split(',').map((t) => t.trim());
  const asset = assetPathOf(event);
  if (!types.includes(event.type) || !asset.startsWith('/content/dam/')
    || (params.ASSET_ROOT && !asset.startsWith(params.ASSET_ROOT))) {
    return { statusCode: 200, body: { ignored: true } };
  }

  const resp = await fetch(`https://api.github.com/repos/${params.GITHUB_REPO}/dispatches`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${params.GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
      'User-Agent': 'asset-metadata-events',
    },
    body: JSON.stringify({ event_type: 'asset-metadata-changed', client_payload: { asset } }),
  });
  if (!resp.ok) return { statusCode: 502, body: { error: `workflow trigger failed: ${resp.status}` } };
  return { statusCode: 200, body: { triggered: true, asset } };
}

exports.main = main;
