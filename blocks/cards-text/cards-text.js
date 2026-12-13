/**
 * Text cards: each row is one card holding a heading and text (no images).
 * Multiple cells in a row are merged into a single card body.
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'cards-text-list';

  [...block.children].forEach((row) => {
    const cells = [...row.children].filter((cell) => cell.textContent.trim()
      || cell.querySelector('picture, img'));
    if (!cells.length) return;

    const li = document.createElement('li');
    li.className = 'cards-text-card';
    const body = document.createElement('div');
    body.className = 'cards-text-card-body';
    cells.forEach((cell) => body.append(...cell.childNodes));
    li.append(body);
    ul.append(li);
  });

  block.replaceChildren(ul);
}
