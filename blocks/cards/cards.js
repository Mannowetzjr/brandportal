/**
 * Cards — grid of guideline teasers (image, title, text, optional link).
 * Each row is one card: [image] [title + text + link]
 * @param {Element} block The cards block element
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'cards-list';
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-card';
    [...row.children].forEach((cell) => {
      const onlyImage = cell.querySelector('img') && !cell.textContent.trim();
      cell.className = onlyImage ? 'cards-card-image' : 'cards-card-body';
      li.append(cell);
    });
    const link = li.querySelector('.cards-card-body p:last-child > a:only-child');
    if (link) {
      link.classList.add('cards-card-link');
      link.closest('p').classList.add('cards-card-cta');
    }
    ul.append(li);
  });
  block.replaceChildren(ul);
}
