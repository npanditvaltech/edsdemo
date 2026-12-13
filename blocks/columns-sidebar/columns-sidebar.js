/**
 * Columns sidebar: a narrow side column (heading + list) beside a wide main column
 * (pull quote / text). A cell whose content is a blockquote or opens with a
 * quotation mark is marked as the quote cell.
 */
export default function decorate(block) {
  [...block.children].forEach((row) => {
    row.classList.add('columns-sidebar-row');
    const cells = [...row.children].filter((cell) => {
      if (!cell.textContent.trim() && !cell.querySelector('picture, img')) {
        cell.remove();
        return false;
      }
      return true;
    });

    cells.forEach((cell, i) => {
      cell.classList.add(i === 0 && cells.length > 1 ? 'columns-sidebar-aside' : 'columns-sidebar-main');
      const text = cell.textContent.trim();
      if (cell.querySelector('blockquote') || /^["“”‘'«]/.test(text)) {
        cell.classList.add('columns-sidebar-quote');
        // a trailing short paragraph starting with a dash is the attribution
        const last = cell.lastElementChild;
        if (last && last.tagName === 'P' && /^[—–-]/.test(last.textContent.trim())) {
          last.classList.add('columns-sidebar-cite');
        }
      }
    });
  });
}
