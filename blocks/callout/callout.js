/**
 * Callout — highlighted note. Variants: (info) default, (example) for copy examples.
 * Rows: [content]
 * @param {Element} block The callout block element
 */
export default function decorate(block) {
  const content = document.createElement('div');
  content.className = 'callout-content';
  block.querySelectorAll(':scope > div > div').forEach((cell) => content.append(...cell.childNodes));
  const label = document.createElement('p');
  label.className = 'callout-label';
  label.textContent = block.classList.contains('example') ? 'Example' : 'Note';
  block.replaceChildren(label, content);
}
