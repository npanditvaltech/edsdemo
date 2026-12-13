/*
 * Accordion FAQ Block
 * Each row: question cell | answer cell.
 * Rendered like the source .faq-list: a toggle button per question that opens its
 * answer panel. Items open and close independently (several can be open at once).
 */

let idCount = 0;

function toggle(item, button) {
  const open = !item.classList.contains('is-open');
  item.classList.toggle('is-open', open);
  button.setAttribute('aria-expanded', String(open));
}

export default function decorate(block) {
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const label = cells[0];
    if (!label || !label.textContent.trim()) {
      row.remove();
      return;
    }

    idCount += 1;
    const id = `accordion-faq-${idCount}`;

    // button only allows phrasing content: unwrap any block-level question markup
    const text = document.createElement('span');
    text.className = 'accordion-faq-item-text';
    const blocks = label.querySelectorAll('p, h1, h2, h3, h4, h5, h6');
    if (blocks.length) {
      blocks.forEach((el, i) => {
        if (i) text.append(' ');
        text.append(...el.childNodes);
      });
    } else {
      text.append(...label.childNodes);
    }

    const icon = document.createElement('span');
    icon.className = 'accordion-faq-item-icon';
    icon.setAttribute('aria-hidden', 'true');

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'accordion-faq-item-label';
    button.id = `${id}-label`;
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', `${id}-panel`);
    button.append(text, icon);

    const body = cells[1] || document.createElement('div');
    body.className = 'accordion-faq-item-body';
    // fold any extra cells into the answer body
    cells.slice(2).forEach((extra) => body.append(...extra.childNodes));

    const panel = document.createElement('div');
    panel.className = 'accordion-faq-item-panel';
    panel.id = `${id}-panel`;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', button.id);
    panel.append(body);

    const item = document.createElement('div');
    item.className = 'accordion-faq-item';
    item.append(button, panel);
    row.replaceWith(item);
  });

  block.addEventListener('click', (e) => {
    const button = e.target.closest('.accordion-faq-item-label');
    if (!button || !block.contains(button)) return;
    toggle(button.closest('.accordion-faq-item'), button);
  });
}
