/**
 * Columns steps: each row is one step — number cell | title + text cell.
 * If a row has a single cell, a step number is generated from the row position.
 */
export default function decorate(block) {
  const rows = [...block.children].filter((row) => {
    if (!row.textContent.trim()) {
      row.remove();
      return false;
    }
    return true;
  });

  const list = document.createElement('ol');
  list.className = 'columns-steps-list';

  rows.forEach((row, i) => {
    const cells = [...row.children].filter((cell) => cell.textContent.trim());
    const li = document.createElement('li');
    li.className = 'columns-steps-item';

    const number = document.createElement('div');
    number.className = 'columns-steps-number';
    const body = document.createElement('div');
    body.className = 'columns-steps-body';

    if (cells.length > 1) {
      number.textContent = cells[0].textContent.trim();
      cells.slice(1).forEach((cell) => body.append(...cell.childNodes));
    } else {
      number.textContent = String(i + 1).padStart(2, '0');
      if (cells[0]) body.append(...cells[0].childNodes);
    }
    number.setAttribute('aria-hidden', 'true');

    li.append(number, body);
    list.append(li);
  });

  block.replaceChildren(list);
}
