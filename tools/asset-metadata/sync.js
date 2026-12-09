#!/usr/bin/env node
/*
 * Manual Asset Library metadata sync on local page files (see lib.js for the rules).
 *
 *   node tools/asset-metadata/sync.js [--dry-run] content/asset-library/*.plain.html
 *
 * The automatic job (sync-da.js, run by .github/workflows/asset-metadata-sync.yml) works on
 * Document Authoring directly and keeps its state there.
 */
const fs = require('fs');
const path = require('path');
const { syncHtml } = require('./lib.js');

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const files = args.filter((a) => !a.startsWith('--'));
const STATE_FILE = path.join(__dirname, 'state.json');

(async () => {
  if (!files.length) {
    console.error('usage: node tools/asset-metadata/sync.js [--dry-run] <page.plain.html>…');
    process.exit(1);
  }
  const state = fs.existsSync(STATE_FILE) ? JSON.parse(fs.readFileSync(STATE_FILE, 'utf8')) : {};
  for (const file of files) {
    // eslint-disable-next-line no-await-in-loop
    const { html, report, changed } = await syncHtml(fs.readFileSync(file, 'utf8'), state);
    if (changed && !dryRun) fs.writeFileSync(file, html);
    console.log(`\n${file}${dryRun ? ' (dry run)' : ''}`);
    if (!report.length) console.log('  no AEM assets');
    report.forEach((r) => console.log('  ', JSON.stringify(r)));
  }
  if (!dryRun) fs.writeFileSync(STATE_FILE, `${JSON.stringify(state, null, 2)}\n`);
})();
