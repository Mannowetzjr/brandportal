#!/usr/bin/env node
/*
 * Automatic Asset Library metadata sync against Document Authoring (run by
 * .github/workflows/asset-metadata-sync.yml every few minutes and when AEM reports a metadata
 * change). For every page under PAGES_ROOT it
 *   1. reads the page source from Document Authoring,
 *   2. fills / refreshes tile titles, descriptions and alt text from AEM metadata (lib.js rules:
 *      text typed by authors is kept),
 *   3. saves the page only if nobody changed it during the run, then previews and publishes it.
 * The record of generated text lives in Document Authoring (STATE_PATH), so runs share it.
 *
 *   node tools/asset-metadata/sync-da.js [--dry-run] [--asset "/content/dam/…"]
 *
 * --asset limits the run to pages that use this AEM asset (event-driven runs).
 *
 * Environment (GitHub Actions secrets / variables):
 *   DA_ORG, DA_SITE         default mannowetzjr / brandportal
 *   PAGES_ROOT              default /asset-library
 *   STATE_PATH              default /.asset-metadata/state.json
 *   IMS_CLIENT_ID, IMS_CLIENT_SECRET, IMS_SCOPES
 *                           OAuth Server-to-Server credential of a technical account that may
 *                           write the site in Document Authoring (DA permissions)
 *   DA_TOKEN                alternative to the IMS_* values: a ready access token
 *   AEM_ADMIN_API_KEY       site Admin API key with the "publish" role (preview + publish)
 *   PUBLISH                 "false" = save and preview only
 */
const { syncHtml, assetPaths } = require('./lib.js');

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const assetArg = args.includes('--asset') ? args[args.indexOf('--asset') + 1] : process.env.ASSET || '';
const ORG = process.env.DA_ORG || 'mannowetzjr';
const SITE = process.env.DA_SITE || 'brandportal';
const ROOT = (process.env.PAGES_ROOT || '/asset-library').replace(/\/+$/, '');
const STATE_PATH = process.env.STATE_PATH || '/.asset-metadata/state.json';
const PUBLISH = String(process.env.PUBLISH ?? 'true').toLowerCase() !== 'false';
const DA = `https://admin.da.live/source/${ORG}/${SITE}`;

let daHeaders = {};

async function imsToken() {
  if (process.env.DA_TOKEN) return process.env.DA_TOKEN;
  const { IMS_CLIENT_ID: id, IMS_CLIENT_SECRET: secret, IMS_SCOPES: scope } = process.env;
  if (!id || !secret) return null;
  const resp = await fetch('https://ims-na1.adobelogin.com/ims/token/v3', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'client_credentials', client_id: id, client_secret: secret, scope: scope || 'openid,AdobeID',
    }),
  });
  if (!resp.ok) throw new Error(`IMS token request failed: ${resp.status}`);
  return (await resp.json()).access_token;
}

async function daGet(path) {
  const resp = await fetch(`${DA}${path}`, { headers: daHeaders });
  if (resp.status === 404) return null;
  if (!resp.ok) throw new Error(`DA read ${path}: ${resp.status}`);
  return resp.text();
}

async function daPut(path, body, type) {
  const form = new FormData();
  form.append('data', new Blob([body], { type }), path.split('/').pop());
  const resp = await fetch(`${DA}${path}`, { method: 'POST', headers: daHeaders, body: form });
  if (!resp.ok) throw new Error(`DA write ${path}: ${resp.status}`);
}

async function listPages() {
  const resp = await fetch(`https://admin.da.live/list/${ORG}/${SITE}${ROOT}`, { headers: daHeaders });
  if (!resp.ok) throw new Error(`DA list ${ROOT}: ${resp.status}`);
  const items = await resp.json();
  return items.filter((i) => i.ext === 'html')
    .map((i) => i.path.replace(`/${ORG}/${SITE}`, ''));
}

async function adminPost(action, pagePath) {
  const key = process.env.AEM_ADMIN_API_KEY;
  const headers = key ? { 'X-Auth-Token': key } : {};
  const webPath = pagePath.replace(/\.html$/, '');
  const resp = await fetch(`https://admin.hlx.page/${action}/${ORG}/${SITE}/main${webPath}`, { method: 'POST', headers });
  if (!resp.ok) throw new Error(`${action} ${webPath}: ${resp.status}`);
}

/** State is stored as a DA sheet: one row per asset { asset, title, description }. */
async function loadState() {
  const raw = await daGet(STATE_PATH);
  if (!raw) return { generated: {} };
  const json = JSON.parse(raw);
  const rows = json.data || json[json[':names']?.[0]]?.data || [];
  return { generated: Object.fromEntries(rows.map((r) => [r.asset, { title: r.title, description: r.description }])) };
}

function stateSheet(state) {
  const data = Object.entries(state.generated).map(([asset, g]) => ({ asset, ...g }));
  return JSON.stringify({
    total: data.length, limit: data.length, offset: 0, data, ':type': 'sheet',
  });
}

const mainOf = (doc) => (doc.match(/<main>([\s\S]*)<\/main>/) || [null, doc])[1];
const withMain = (doc, main) => (/<main>[\s\S]*<\/main>/.test(doc)
  ? doc.replace(/<main>[\s\S]*<\/main>/, () => `<main>${main}</main>`)
  : `<body><header></header><main>${main}</main><footer></footer></body>`);

(async () => {
  const token = await imsToken();
  if (process.env.GITHUB_ACTIONS && (!token || !process.env.AEM_ADMIN_API_KEY)) {
    // scheduled runs stay green until the secrets are set up (see tools/asset-metadata/README.md)
    console.log('Asset metadata sync is not configured yet: set IMS_CLIENT_ID, IMS_CLIENT_SECRET and AEM_ADMIN_API_KEY.');
    return;
  }
  daHeaders = token ? { Authorization: `Bearer ${token}` } : {};
  const state = await loadState();
  const before = stateSheet(state);
  const pages = await listPages();
  const summary = { pages: pages.length, updated: [], skipped: [], unchanged: [], errors: [] };

  for (const page of pages) {
    try {
      // eslint-disable-next-line no-await-in-loop
      const doc = await daGet(page);
      if (!doc) continue;
      if (assetArg && !assetPaths(mainOf(doc)).includes(assetArg)) continue;
      // eslint-disable-next-line no-await-in-loop
      const { html, report, changed } = await syncHtml(mainOf(doc), state);
      const changes = report.filter((r) => r.changes);
      if (!changed) { summary.unchanged.push(page); continue; }
      if (dryRun) { summary.updated.push({ page, changes, dryRun: true }); continue; }
      // only save if nobody edited the page meanwhile (otherwise the next run retries)
      // eslint-disable-next-line no-await-in-loop
      if ((await daGet(page)) !== doc) { summary.skipped.push({ page, reason: 'edited during the run' }); continue; }
      // eslint-disable-next-line no-await-in-loop
      await daPut(page, withMain(doc, html), 'text/html');
      // eslint-disable-next-line no-await-in-loop
      await adminPost('preview', page);
      // eslint-disable-next-line no-await-in-loop
      if (PUBLISH) await adminPost('live', page);
      summary.updated.push({ page, changes, published: PUBLISH });
    } catch (e) {
      summary.errors.push({ page, error: e.message });
    }
  }

  if (!dryRun && stateSheet(state) !== before) await daPut(STATE_PATH, stateSheet(state), 'application/json');
  console.log(JSON.stringify(summary, null, 2));
  if (summary.errors.length) process.exitCode = 1;
})().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
