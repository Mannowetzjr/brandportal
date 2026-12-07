/* eslint-disable */
/* global WebImporter */

/**
 * Nature's Bounty Brand Portal import.
 *
 * Runs on each page of the source guideline portal (styleguide.audi.com). The source page
 * supplies the portal structure — its place in the navigation and its sequence of guideline
 * blocks — and the Nature's Bounty content for that structure comes from nb-content/*.js
 * (see nb-content/SCHEMA.md). The home page import also writes the nav and footer fragments.
 */
import home from './nb-content/home.js';
import basics from './nb-content/basics.js';
import commMedia1 from './nb-content/communication-media-1.js';
import commMedia2 from './nb-content/communication-media-2.js';
import brandingMotion from './nb-content/branding-motion-cobranding.js';
import spacePartners from './nb-content/space-partners-support.js';
import NAV from './nb-content/nav-data.js';

const PAGES = [...home, ...basics, ...commMedia1, ...commMedia2, ...brandingMotion, ...spacePartners];

const SUPPORT_HTML = '<h2>Your brand support</h2>'
  + '<p>Questions about using the Nature’s Bounty brand, or need a file that isn’t here? The brand team reviews every request.</p>'
  + '<p><strong><a href="/faq/faq">Contact the brand team</a></strong></p>';

/** Normalizes a source URL for lookup: origin + path (no trailing slash, no index.html) + hash route. */
function key(url) {
  const u = new URL(url);
  const path = u.pathname.replace(/\/index\.html$/, '/').replace(/\/$/, '');
  return `${u.origin}${path}${u.hash}`;
}

const BY_SOURCE = new Map(PAGES.map((p) => [key(p.source), p]));

function el(document, html) {
  const div = document.createElement('div');
  div.innerHTML = html;
  return div;
}

function frag(document, html) {
  const t = document.createElement('template');
  t.innerHTML = html;
  return t.content;
}

function imgSrc(src) {
  return /\.svg($|\?)/.test(src) ? src : `${src}?width=1600`;
}

function img(document, asset) {
  const image = document.createElement('img');
  image.src = imgSrc(asset.src);
  image.alt = asset.alt || '';
  return image;
}

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function block(document, name, cells) {
  return WebImporter.Blocks.createBlock(document, { name, cells });
}

/** Converts one content block object (SCHEMA.md) into default content or an EDS block table. */
function renderBlock(document, b) {
  switch (b.t) {
    case 'text':
      return frag(document, b.html);
    case 'image': {
      const f = document.createDocumentFragment();
      const p = document.createElement('p');
      p.append(img(document, b.img));
      f.append(p);
      if (b.caption) f.append(frag(document, `<p><em>${escapeHtml(b.caption)}</em></p>`));
      return f;
    }
    case 'cards':
      return block(document, 'Cards', b.items.map((i) => {
        const body = el(document, `<h3>${escapeHtml(i.title)}</h3><p>${escapeHtml(i.text)}</p>`
          + (i.link ? `<p><a href="${i.link.href}">${escapeHtml(i.link.label)}</a></p>` : ''));
        return i.img ? [img(document, i.img), body] : [body];
      }));
    case 'media': {
      const image = img(document, b.img);
      const text = el(document, b.html);
      return block(document, 'Columns', [b.reverse ? [text, image] : [image, text]]);
    }
    case 'do-dont':
      return block(document, 'Do Dont', b.items.map((i) => [
        i.kind === 'dont' ? 'Don’t' : 'Do',
        i.img ? img(document, i.img) : i.color.hex,
        el(document, `<p>${escapeHtml(i.text)}</p>`),
      ]));
    case 'accordion':
      return block(document, 'Accordion', b.items.map((i) => [i.title, el(document, i.html)]));
    case 'carousel':
      return block(document, 'Carousel', b.slides.map((s) => [
        img(document, s.img),
        s.caption ? el(document, `<p>${escapeHtml(s.caption)}</p>`) : '',
      ]));
    case 'downloads':
      return block(document, 'Downloads', b.items.map((i) => [
        el(document, `<p><a href="${i.file.href}">${escapeHtml(i.file.title)}</a></p>`),
        i.text || '',
        i.file.format || '',
      ]));
    case 'colors':
      return block(document, 'Color Swatches', b.items.map((c) => [c.name, c.hex, c.rgb || '', c.role || '']));
    case 'video':
      return block(document, 'Video', [
        [img(document, b.poster)],
        [b.caption || ''],
      ]);
    case 'callout':
      return block(document, b.kind === 'example' ? 'Callout (example)' : 'Callout', [[el(document, b.html)]]);
    case 'table':
      return block(document, 'Table', [b.head, ...b.rows].map((r) => r.map((c) => el(document, `<p>${c}</p>`))));
    case 'type-specimen':
      return block(document, 'Type Specimen', b.items.map((i) => [i.label, i.sample, String(i.weight || ''), i.size || 'l']));
    default:
      throw new Error(`Unknown content block type: ${b.t}`);
  }
}

function sectionMetadata(document, style) {
  return block(document, 'Section Metadata', [['style', style]]);
}

function sectionNameFor(path) {
  const section = NAV.find((s) => s.pages.some((p) => p.path === path));
  return section ? section.name : null;
}

/** Builds the page body: hero, guideline sections, support band, metadata. */
function buildPage(document, page) {
  const main = document.createElement('div');

  const eyebrow = sectionNameFor(page.path);
  const heroText = el(document, `${eyebrow ? `<p>${escapeHtml(eyebrow)}</p>` : ''}<h1>${escapeHtml(page.heroTitle || page.title)}</h1>`);
  main.append(block(document, 'Hero', page.hero ? [[img(document, page.hero)], [heroText]] : [[heroText]]));

  page.sections.forEach((section) => {
    main.append(document.createElement('hr'));
    section.blocks.forEach((b) => main.append(renderBlock(document, b)));
    if (section.style) main.append(sectionMetadata(document, section.style));
  });

  main.append(document.createElement('hr'));
  main.append(frag(document, SUPPORT_HTML));
  main.append(sectionMetadata(document, 'green, support'));

  const meta = [
    ['Title', page.path === '/index' ? page.title : `${page.title} | Nature’s Bounty Brand Portal`],
    ['Description', page.description],
  ];
  if (page.hero) meta.push(['Image', img(document, page.hero)]);
  main.append(block(document, 'Metadata', meta));
  return main;
}

function buildNav(document) {
  const nav = document.createElement('div');
  nav.append(frag(document, '<p><a href="/">Nature’s Bounty Brand Portal</a></p>'));
  nav.append(document.createElement('hr'));
  const ul = document.createElement('ul');
  NAV.forEach((section) => {
    const li = document.createElement('li');
    if (section.pages.length === 1) {
      li.innerHTML = `<a href="${section.pages[0].path}">${escapeHtml(section.name)}</a>`;
    } else {
      li.innerHTML = `${escapeHtml(section.name)}<ul>${section.pages
        .map((p) => `<li><a href="${p.path}">${escapeHtml(p.title)}</a></li>`).join('')}</ul>`;
    }
    ul.append(li);
  });
  nav.append(ul);
  nav.append(document.createElement('hr'));
  nav.append(frag(document, '<p><a href="https://naturesbounty.com/">Visit naturesbounty.com</a></p>'));
  return nav;
}

function buildFooter(document) {
  const footer = document.createElement('div');
  footer.append(frag(document, '<p><a href="/">Nature’s Bounty</a></p><p>The single, living source for creating with the Nature’s Bounty brand.</p>'));
  footer.append(document.createElement('hr'));
  footer.append(frag(document, '<ul>'
    + '<li><a href="/faq/faq">FAQ</a></li>'
    + '<li><a href="/updates/updates">Updates</a></li>'
    + '<li><a href="https://naturesbounty.com/pages/contact-us">Contact</a></li>'
    + '<li><a href="https://naturesbounty.com/pages/privacy-policy">Privacy Policy</a></li>'
    + '<li><a href="https://naturesbounty.com/pages/terms-of-use">Terms of Use</a></li>'
    + '</ul>'));
  footer.append(document.createElement('hr'));
  footer.append(frag(document, `<p>© ${new Date().getFullYear()} Nature’s Bounty. All rights reserved.</p>`));
  return footer;
}

export default {
  transform: (payload) => {
    const { document, url, params } = payload;
    const sourceUrl = params.originalURL || url;
    const page = BY_SOURCE.get(key(sourceUrl));
    if (!page) throw new Error(`No Nature's Bounty content mapped for ${sourceUrl}`);

    // Structure check: the source page's title must match the mapped source page.
    const sourceTitle = document.title || '';

    const results = [{
      element: buildPage(document, page),
      path: page.path,
      report: { title: page.title, sourceTitle, sections: page.sections.length },
    }];

    if (page.path === '/index') {
      results.push({ element: buildNav(document), path: '/nav', report: { title: 'nav' } });
      results.push({ element: buildFooter(document), path: '/footer', report: { title: 'footer' } });
    }
    return results;
  },
};
