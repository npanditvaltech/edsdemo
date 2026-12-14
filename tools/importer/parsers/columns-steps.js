/* eslint-disable */
/* global WebImporter */
/**
 * Parser: columns-steps
 * Source: .editorial-index (home, expeditions).
 * Block (blocks/columns-steps): one row per .editorial-index-item
 * [number | heading + text].
 */
function findRoot(element) {
  if (element.matches && element.matches('.editorial-index')) return element;
  return element.querySelector('.editorial-index') || element;
}

export default function parse(element, { document }) {
  const root = findRoot(element);
  let items = [...root.querySelectorAll(':scope > .editorial-index-item')];
  if (!items.length) items = [...root.querySelectorAll('.editorial-index-item')];
  const cells = [];

  items.forEach((item) => {
    // number: the dedicated span, or (if html2md unwrapped it) loose text before the body div
    let number = '';
    const numEl = item.querySelector('.editorial-index-number');
    if (numEl) {
      number = numEl.textContent.trim();
    } else {
      number = [...item.childNodes]
        .filter((n) => n.nodeType === 3 || (n.nodeType === 1 && !n.querySelector('h1, h2, h3, h4, h5, h6, p')))
        .map((n) => n.textContent.trim()).join(' ').trim();
    }

    const bodyEl = [...item.children].find((c) => c !== numEl && c.querySelector('h1, h2, h3, h4, h5, h6, p')) || item;
    const body = [];
    bodyEl.querySelectorAll('h1, h2, h3, h4, h5, h6, p, ul, ol').forEach((el) => {
      if (el === numEl || body.some((b) => b.contains(el))) return;
      if (el.textContent.trim()) body.push(el);
    });

    if (!number && !body.length) return;
    cells.push([number, body.length ? body : '']);
  });

  if (!cells.length) cells.push(['', '']);
  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-steps', cells });
  root.replaceWith(block);
}
