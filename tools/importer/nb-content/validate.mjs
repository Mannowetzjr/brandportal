/* eslint-disable */
// Validates Nature's Bounty page content files against SCHEMA.md.
// Usage: node tools/importer/nb-content/validate.mjs <section-file.js> [...]
import { readFileSync, writeFileSync, mkdtempSync, readdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';

const here = dirname(fileURLToPath(import.meta.url));
const pages = readFileSync(resolve(here, 'pages.tsv'), 'utf8').trim().split('\n').map((l) => l.split('\t'));
const validPaths = new Set(['/index', ...pages.map((p) => p[3])]);
const sourceToPath = new Map(pages.map((p) => [p[2], p[3]]));

const TYPES = {
  text: (b) => typeof b.html === 'string' && b.html.trim().startsWith('<'),
  image: (b) => b.img?.src,
  cards: (b) => Array.isArray(b.items) && b.items.length && b.items.every((i) => i.title && i.text),
  media: (b) => b.img?.src && typeof b.html === 'string',
  'do-dont': (b) => Array.isArray(b.items) && b.items.every((i) => ['do', 'dont'].includes(i.kind) && (i.img?.src || i.color?.hex) && i.text),
  accordion: (b) => Array.isArray(b.items) && b.items.every((i) => i.title && i.html),
  carousel: (b) => Array.isArray(b.slides) && b.slides.length >= 2 && b.slides.every((s) => s.img?.src),
  downloads: (b) => Array.isArray(b.items) && b.items.every((i) => i.file?.href),
  colors: (b) => Array.isArray(b.items) && b.items.every((i) => i.hex),
  video: (b) => b.poster?.src,
  callout: (b) => ['info', 'example'].includes(b.kind) && typeof b.html === 'string',
  table: (b) => Array.isArray(b.head) && Array.isArray(b.rows) && b.rows.every((r) => r.length === b.head.length),
  'type-specimen': (b) => Array.isArray(b.items) && b.items.every((i) => i.label && i.sample),
};

let errors = 0;
const err = (m) => { errors += 1; console.error(`  ✗ ${m}`); };

for (const file of process.argv.slice(2)) {
  const dir = mkdtempSync(resolve(tmpdir(), 'nbv-'));
  for (const f of readdirSync(here).filter((n) => n.endsWith('.js'))) {
    writeFileSync(resolve(dir, f.replace(/\.js$/, '.mjs')), readFileSync(resolve(here, f), 'utf8').replace(/from '\.\/([\w-]+)\.js'/g, "from './$1.mjs'"));
  }
  const out = resolve(dir, file.split('/').pop().replace(/\.js$/, '.mjs'));
  const data = (await import(pathToFileURL(out).href)).default;
  console.log(`${file}: ${data.length} pages`);
  for (const p of data) {
    const id = p.path || p.source;
    if (p.path !== '/index' && sourceToPath.get(p.source) !== p.path) err(`${id}: source/path do not match pages.tsv`);
    if (!p.title) err(`${id}: missing title`);
    if (!p.description) err(`${id}: missing description`);
    if (!Array.isArray(p.sections) || !p.sections.length) { err(`${id}: no sections`); continue; }
    p.sections.forEach((s, si) => {
      if (s.style && !['linen', 'green', 'sage'].includes(s.style)) err(`${id} s${si}: bad style ${s.style}`);
      (s.blocks || []).forEach((b, bi) => {
        const check = TYPES[b.t];
        if (!check) err(`${id} s${si}b${bi}: unknown type ${b.t}`);
        else if (!check(b)) err(`${id} s${si}b${bi}: invalid ${b.t} (missing asset or field?)`);
        const html = JSON.stringify(b);
        if (/audi|vorsprung|ingolstadt/i.test(html)) err(`${id} s${si}b${bi}: mentions Audi`);
        for (const m of html.matchAll(/href=\\?"(\/[^"\\#]*)/g)) if (!validPaths.has(m[1])) err(`${id}: broken internal link ${m[1]}`);
        if (b.items) b.items.forEach((i) => { if (i.link?.href?.startsWith('/') && !validPaths.has(i.link.href)) err(`${id}: broken card link ${i.link.href}`); });
      });
    });
    console.log(`  ✓ ${id} (${p.sections.length} sections)`);
  }
}
if (errors) { console.error(`${errors} error(s)`); process.exit(1); }
console.log('OK');
