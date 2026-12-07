const SIZES = ['xs', 's', 'm', 'l', 'xl'];

/**
 * Type specimen — shows brand type styles at their weight and size.
 * Each row: [label] [sample text] [weight, e.g. 800] [size: xs|s|m|l|xl]
 * @param {Element} block The type-specimen block element
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'type-specimen-list';
  [...block.children].forEach((row) => {
    const [label, sample, weight, size] = [...row.children].map((c) => c.textContent.trim());
    const li = document.createElement('li');
    li.className = 'type-specimen-item';
    const meta = document.createElement('p');
    meta.className = 'type-specimen-label';
    meta.textContent = label;
    const specimen = document.createElement('p');
    specimen.className = `type-specimen-sample size-${SIZES.includes(size) ? size : 'l'}`;
    const w = parseInt(weight, 10);
    if (w >= 100 && w <= 900) specimen.style.fontWeight = w;
    specimen.textContent = sample;
    li.append(meta, specimen);
    ul.append(li);
  });
  block.replaceChildren(ul);
}
