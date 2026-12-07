/**
 * Columns — side-by-side image and text (guideline "media" layout).
 * One row, two cells; cell order is authored (image first or text first).
 * @param {Element} block The columns block element
 */
export default function decorate(block) {
  const firstRow = block.firstElementChild;
  if (firstRow) block.classList.add(`columns-${firstRow.children.length}-cols`);
  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      const onlyImage = col.querySelector('img') && !col.textContent.trim();
      col.classList.add(onlyImage ? 'columns-img-col' : 'columns-text-col');
    });
  });
}
