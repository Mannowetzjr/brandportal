/**
 * Hero — page cover with a full-bleed background image and the page title.
 * Rows: [image] (optional), [eyebrow + h1 + text]
 * @param {Element} block The hero block element
 */
export default function decorate(block) {
  const img = block.querySelector('img');
  let picture = img ? img.closest('picture') : null;
  if (img && !picture) {
    picture = document.createElement('picture');
    picture.append(img);
  }

  const content = document.createElement('div');
  content.className = 'hero-content';
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    [...cell.children].forEach((child) => {
      if (child.querySelector('picture, img') && !child.textContent.trim()) return;
      if (child.matches('picture')) return;
      content.append(child);
    });
  });

  const eyebrow = content.querySelector(':scope > p:first-child:not(:only-child)');
  if (eyebrow && eyebrow.nextElementSibling?.matches('h1')) eyebrow.classList.add('hero-eyebrow');

  if (picture) {
    picture.classList.add('hero-image');
    block.replaceChildren(picture, content);
  } else {
    block.classList.add('no-image');
    block.replaceChildren(content);
  }
}
