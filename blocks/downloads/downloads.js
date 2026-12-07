/**
 * Downloads — list of brand files (logos, fonts, key visuals).
 * Each row: [linked file title] [description] [format]
 * @param {Element} block The downloads block element
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'downloads-list';
  [...block.children].forEach((row) => {
    const [titleCell, descCell, formatCell] = row.children;
    const link = titleCell?.querySelector('a');
    if (!link) return;
    const li = document.createElement('li');
    li.className = 'downloads-entry';
    const format = formatCell?.textContent.trim();

    const a = document.createElement('a');
    a.href = link.href;
    a.className = 'downloads-item';
    a.setAttribute('download', '');
    if (link.hostname !== window.location.hostname) {
      a.target = '_blank';
      a.rel = 'noopener';
    }

    const icon = document.createElement('span');
    icon.className = 'downloads-icon';
    icon.setAttribute('aria-hidden', 'true');

    const text = document.createElement('span');
    text.className = 'downloads-text';
    const title = document.createElement('strong');
    title.textContent = link.textContent.trim();
    text.append(title);
    if (descCell && descCell.textContent.trim()) {
      const desc = document.createElement('span');
      desc.className = 'downloads-desc';
      desc.textContent = descCell.textContent.trim();
      text.append(desc);
    }
    a.append(icon, text);
    if (format) {
      const pill = document.createElement('span');
      pill.className = 'downloads-format';
      pill.textContent = format;
      a.append(pill);
    }
    li.append(a);
    ul.append(li);
  });
  block.replaceChildren(ul);
}
