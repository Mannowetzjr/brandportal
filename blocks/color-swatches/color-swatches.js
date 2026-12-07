/**
 * Color swatches — brand palette with values and usage role. Click a swatch to copy its HEX.
 * Each row: [name] [HEX] [RGB] [role]
 * @param {Element} block The color-swatches block element
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'color-swatches-list';
  [...block.children].forEach((row) => {
    const [name, hex, rgb, role] = [...row.children].map((c) => c.textContent.trim());
    if (!hex) return;
    const li = document.createElement('li');
    li.className = 'color-swatches-item';

    const swatch = document.createElement('button');
    swatch.type = 'button';
    swatch.className = 'color-swatches-chip';
    swatch.style.backgroundColor = hex;
    swatch.setAttribute('aria-label', `Copy ${name} ${hex}`);
    const copied = document.createElement('span');
    copied.className = 'color-swatches-copied';
    copied.setAttribute('aria-live', 'polite');
    swatch.append(copied);
    swatch.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(hex);
        copied.textContent = 'Copied';
        setTimeout(() => { copied.textContent = ''; }, 1500);
      } catch (e) {
        // clipboard not available
      }
    });

    const info = document.createElement('div');
    info.className = 'color-swatches-info';
    info.innerHTML = `<h3></h3><dl><dt>HEX</dt><dd class="hex"></dd>${rgb ? '<dt>RGB</dt><dd class="rgb"></dd>' : ''}</dl>`;
    info.querySelector('h3').textContent = name;
    info.querySelector('.hex').textContent = hex.toUpperCase();
    if (rgb) info.querySelector('.rgb').textContent = rgb;
    if (role) {
      const p = document.createElement('p');
      p.textContent = role;
      info.append(p);
    }
    li.append(swatch, info);
    ul.append(li);
  });
  block.replaceChildren(ul);
}
