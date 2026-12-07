const HEX = /^#[0-9a-f]{3,8}$/i;

/**
 * Do / Don't — grid of usage examples marked as correct or incorrect.
 * Each row: [Do | Don't] [image or hex color] [rule text]
 * @param {Element} block The do-dont block element
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'do-dont-list';
  [...block.children].forEach((row) => {
    const [kindCell, visualCell, textCell] = row.children;
    if (!kindCell) return;
    const isDont = /don.?t/i.test(kindCell.textContent);
    const li = document.createElement('li');
    li.className = `do-dont-item ${isDont ? 'do-dont-dont' : 'do-dont-do'}`;

    const visual = document.createElement('div');
    visual.className = 'do-dont-visual';
    const picture = visualCell?.querySelector('picture, img');
    const hex = visualCell?.textContent.trim();
    if (picture) {
      visual.append(picture.closest('picture') || picture);
    } else if (hex && HEX.test(hex)) {
      visual.classList.add('do-dont-swatch');
      visual.style.backgroundColor = hex;
      visual.setAttribute('aria-label', `Color ${hex}`);
      visual.setAttribute('role', 'img');
    }

    const label = document.createElement('p');
    label.className = 'do-dont-label';
    label.innerHTML = `<span class="do-dont-icon" aria-hidden="true">${isDont ? '&#10005;' : '&#10003;'}</span>${isDont ? 'Don’t' : 'Do'}`;

    const text = document.createElement('div');
    text.className = 'do-dont-text';
    if (textCell) text.append(...textCell.childNodes);

    li.append(visual, label, text);
    ul.append(li);
  });
  block.replaceChildren(ul);
}
