/**
 * Accordion — collapsible details (FAQs, updates, technical specs).
 * Each row: [title] [content]
 * @param {Element} block The accordion block element
 */
export default function decorate(block) {
  [...block.children].forEach((row) => {
    const [label, body] = row.children;
    const details = document.createElement('details');
    details.className = 'accordion-item';
    const summary = document.createElement('summary');
    summary.className = 'accordion-item-label';
    summary.append(...(label ? label.childNodes : []));
    const content = document.createElement('div');
    content.className = 'accordion-item-body';
    if (body) content.append(...body.childNodes);
    details.append(summary, content);
    row.replaceWith(details);
  });
}
