import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';
import { getContentRoot, localizeLinks } from '../../scripts/scripts.js';
import { initIms, signIn, signOut } from '../../scripts/ims.js';

const isDesktop = window.matchMedia('(width >= 900px)');

function normalize(path) {
  return path.replace(/^\/content(?=\/)/, '').replace(/\/index$/, '/').replace(/\/$/, '') || '/';
}

function setOpen(nav, open) {
  nav.setAttribute('aria-expanded', open ? 'true' : 'false');
  const toggle = nav.querySelector('.nav-hamburger button');
  if (toggle) toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  document.body.classList.toggle('nav-open', open && !isDesktop.matches);
}

/**
 * Turns the sections list into an accordion: each section with sub-pages becomes a toggle.
 * @param {Element} list top-level <ul> of portal sections
 */
function buildSections(list) {
  const current = normalize(window.location.pathname);
  list.classList.add('nav-sections-list');
  [...list.children].forEach((li, i) => {
    li.querySelectorAll(':scope > p').forEach((p) => p.replaceWith(...p.childNodes));
    const sub = li.querySelector(':scope > ul');
    if (!sub) {
      const a = li.querySelector('a');
      if (a && normalize(new URL(a.href).pathname) === current) {
        a.setAttribute('aria-current', 'page');
        li.classList.add('active');
      }
      return;
    }
    const label = [...li.childNodes].filter((n) => n !== sub).map((n) => n.textContent).join('').trim();
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'nav-section-toggle';
    button.id = `nav-section-${i}`;
    button.textContent = label;
    sub.id = `nav-section-panel-${i}`;
    sub.className = 'nav-subpages';
    button.setAttribute('aria-controls', sub.id);
    [...li.childNodes].filter((n) => n !== sub).forEach((n) => n.remove());
    li.prepend(button);
    li.classList.add('nav-section');

    let expanded = false;
    sub.querySelectorAll('a').forEach((a) => {
      if (normalize(new URL(a.href).pathname) === current) {
        a.setAttribute('aria-current', 'page');
        a.closest('li').classList.add('active');
        expanded = true;
      }
    });
    button.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    button.addEventListener('click', () => {
      button.setAttribute('aria-expanded', button.getAttribute('aria-expanded') === 'true' ? 'false' : 'true');
    });
  });
}

/**
 * Filters the navigation by page title.
 * @param {Element} nav The nav element
 * @param {string} term search text
 */
function filterNav(nav, term) {
  const q = term.trim().toLowerCase();
  nav.classList.toggle('nav-filtering', !!q);
  nav.querySelectorAll('.nav-sections-list > li').forEach((section) => {
    let sectionMatch = !q;
    section.querySelectorAll('.nav-subpages > li').forEach((page) => {
      const match = !q || page.textContent.toLowerCase().includes(q)
        || section.querySelector('.nav-section-toggle')?.textContent.toLowerCase().includes(q);
      page.hidden = !match;
      if (match) sectionMatch = true;
    });
    if (!section.querySelector('.nav-subpages')) {
      sectionMatch = !q || section.textContent.toLowerCase().includes(q);
    }
    section.hidden = !sectionMatch;
  });
}

/**
 * Adds the Adobe account sign-in / sign-out control (only when sign-in is configured).
 * @param {Element} tools the nav tools section
 */
async function addAccount(tools) {
  const ims = await initIms();
  if (!ims) return;
  const signedIn = !!ims.isSignedInUser?.();
  const account = document.createElement('div');
  account.className = 'nav-account';
  if (signedIn) {
    const who = document.createElement('p');
    who.className = 'nav-account-name';
    account.append(who);
    ims.getProfile?.().then((profile) => {
      const name = profile?.displayName || profile?.first_name || profile?.email;
      if (name) who.textContent = `Signed in as ${name}`;
    }).catch(() => {});
  }
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'nav-account-button';
  button.textContent = signedIn ? 'Sign out' : 'Sign in';
  button.addEventListener('click', () => (signedIn ? signOut() : signIn()));
  account.append(button);
  tools.prepend(account);
}

/**
 * loads and decorates the header (portal sidebar)
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : `${getContentRoot()}/nav`;
  const fragment = await loadFragment(navPath);
  if (!fragment) return;

  const nav = document.createElement('nav');
  nav.id = 'nav';
  nav.setAttribute('aria-label', 'Brand portal');
  while (fragment.firstElementChild) nav.append(fragment.firstElementChild);
  localizeLinks(nav);

  const [brand, sections, tools] = [...nav.children];
  ['brand', 'sections', 'tools'].forEach((c, i) => nav.children[i]?.classList.add(`nav-${c}`));

  // brand: logo linking home
  if (brand) {
    const link = brand.querySelector('a');
    if (link) {
      const label = link.textContent.trim();
      link.className = 'nav-brand-link';
      link.setAttribute('aria-label', `${label} – home`);
      const shortLabel = label.replace(/^Nature.s Bounty\s*/i, '') || label;
      link.innerHTML = `<img src="${window.hlx.codeBasePath}/icons/nb-logo-cream.svg" alt="" width="200" height="32"><span class="nav-brand-label">${shortLabel}</span>`;
      brand.replaceChildren(link);
    }
  }

  // sections: accordion + search
  if (sections) {
    const list = sections.querySelector('ul');
    if (list) buildSections(list);
    const search = document.createElement('div');
    search.className = 'nav-search';
    search.innerHTML = '<label for="nav-search-input" class="nav-search-label">Search guidelines</label><input id="nav-search-input" type="search" placeholder="Search" autocomplete="off">';
    search.querySelector('input').addEventListener('input', (e) => filterNav(nav, e.target.value));
    sections.prepend(search);
  }

  if (tools) {
    tools.querySelectorAll('a').forEach((a) => {
      if (a.hostname !== window.location.hostname) {
        a.target = '_blank';
        a.rel = 'noopener';
      }
    });
    addAccount(tools);
  }

  // mobile hamburger
  const hamburger = document.createElement('div');
  hamburger.className = 'nav-hamburger';
  hamburger.innerHTML = '<button type="button" aria-controls="nav" aria-label="Open navigation"><span class="nav-hamburger-icon"></span></button>';
  hamburger.querySelector('button').addEventListener('click', () => setOpen(nav, nav.getAttribute('aria-expanded') !== 'true'));
  nav.prepend(hamburger);

  setOpen(nav, false);
  isDesktop.addEventListener('change', () => setOpen(nav, false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.getAttribute('aria-expanded') === 'true') {
      setOpen(nav, false);
      hamburger.querySelector('button').focus();
    }
  });

  const wrapper = document.createElement('div');
  wrapper.className = 'nav-wrapper';
  wrapper.append(nav);
  block.replaceChildren(wrapper);

  // keep the active page visible in the sidebar
  const active = nav.querySelector('[aria-current="page"]');
  if (active && sections && isDesktop.matches) {
    sections.scrollTop = Math.max(0, active.offsetTop - sections.clientHeight / 2);
  }
}
