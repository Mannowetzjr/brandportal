import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';
import { getContentRoot } from '../../scripts/scripts.js';

/**
 * loads and decorates the footer
 * Fragment sections: [brand + text] [links] [legal line]
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : `${getContentRoot()}/footer`;
  const fragment = await loadFragment(footerPath);
  if (!fragment) return;

  const footer = document.createElement('div');
  footer.className = 'footer-inner';
  while (fragment.firstElementChild) footer.append(fragment.firstElementChild);

  const sections = [...footer.querySelectorAll(':scope > .section')];
  ['brand', 'links', 'legal'].forEach((name, i) => sections[i]?.classList.add(`footer-${name}`));

  const brandLink = footer.querySelector('.footer-brand a');
  if (brandLink) {
    const label = brandLink.textContent.trim();
    brandLink.className = 'footer-logo';
    brandLink.setAttribute('aria-label', `${label} – home`);
    brandLink.innerHTML = `<img src="${window.hlx.codeBasePath}/icons/nb-logo-cream.svg" alt="" width="200" height="32">`;
  }

  footer.querySelectorAll('a[href]').forEach((a) => {
    if (a.hostname && a.hostname !== window.location.hostname) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
  });

  block.replaceChildren(footer);
}
