/* eslint-disable */
/* global WebImporter */
/**
 * Parser: accordion-faq
 * Source: .faq-list of .faq-item (button.faq-question + .faq-answer).
 * Block (blocks/accordion-faq): one row per item [question | answer].
 */
function findRoot(element) {
  if (element.matches && element.matches('.faq-list')) return element;
  return element.querySelector('.faq-list') || element;
}

export default function parse(element, { document }) {
  const root = findRoot(element);
  let items = [...root.querySelectorAll(':scope > .faq-item')];
  if (!items.length) items = [...root.querySelectorAll('.faq-item')];
  const cells = [];

  items.forEach((item) => {
    const q = item.querySelector('.faq-question, button, summary, h3, h4');
    let question = '';
    if (q) {
      const label = [...q.querySelectorAll('span')].find((s) => !s.classList.contains('faq-icon') && s.textContent.trim());
      question = (label || q).textContent.replace(/\s+/g, ' ').trim();
    }

    const a = item.querySelector('.faq-answer');
    let answer = '';
    if (a) {
      const blocks = a.querySelector('p, ul, ol, h1, h2, h3, h4, h5, h6');
      if (blocks) {
        answer = [...a.childNodes].filter((n) => n.nodeType === 1 || n.textContent.trim());
      } else {
        // plain text (possibly with inline links) -> one paragraph
        const p = document.createElement('p');
        p.append(...a.childNodes);
        answer = p.textContent.trim() ? [p] : '';
      }
    }

    if (!question && !answer) return;
    cells.push([question, answer]);
  });

  if (!cells.length) cells.push(['', '']);
  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-faq', cells });
  root.replaceWith(block);
}
