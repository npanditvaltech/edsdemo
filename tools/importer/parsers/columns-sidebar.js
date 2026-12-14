/* eslint-disable */
/* global WebImporter */
/**
 * Parser: columns-sidebar
 * Source: blog .grid-layout.grid-align-center (page instances match the enclosing
 * section.secondary-section; only the grid is replaced).
 * Block (blocks/columns-sidebar): one row
 *   [aside: heading + gear list | main: pull-quote paragraph + "— Name" paragraph].
 * The quote is emitted as plain paragraphs so the block JS can detect the quote
 * (leading quotation mark) and mark the trailing dash paragraph as the citation.
 */
function findRoot(element) {
  const sel = '.grid-layout.grid-align-center';
  if (element.matches && element.matches(sel)) return element;
  return element.querySelector(sel) || element;
}

function textP(document, text) {
  const p = document.createElement('p');
  p.textContent = text;
  return p;
}

function columnContent(col, document) {
  const out = [];
  const quote = col.matches('blockquote') ? col : col.querySelector('blockquote, .pull-quote');
  if (quote) {
    const body = quote.querySelector('.pull-quote-body') || quote.querySelector('p');
    const cite = quote.querySelector('cite, .pull-quote-attribution');
    if (body && body.textContent.trim()) out.push(textP(document, body.textContent.trim()));
    else if (!body) {
      const t = [...quote.childNodes].filter((n) => n !== cite).map((n) => n.textContent).join(' ').trim();
      if (t) out.push(textP(document, t));
    }
    // any further paragraphs inside the quote
    quote.querySelectorAll('p').forEach((p) => {
      if (p !== body && p.textContent.trim() && !(cite && cite.contains(p))) out.push(textP(document, p.textContent.trim()));
    });
    if (cite && cite.textContent.trim()) {
      let c = cite.textContent.trim();
      if (!/^[—–-]/.test(c)) c = `— ${c}`;
      out.push(textP(document, c));
    }
    return out;
  }
  col.querySelectorAll('h1, h2, h3, h4, h5, h6, p, ul, ol, img').forEach((el) => {
    if (out.some((o) => o.contains && o.contains(el))) return;
    if (el.tagName === 'IMG') out.push(el.closest('picture') || el);
    else if (el.textContent.trim()) out.push(el);
  });
  return out;
}

export default function parse(element, { document }) {
  const root = findRoot(element);
  const cols = [...root.children].filter((c) => c.textContent.trim() || c.querySelector('img'));
  const row = cols.map((col) => {
    const content = columnContent(col, document);
    return content.length ? content : '';
  });
  // pad to the two-column aside | main structure
  while (row.length < 2) row.push('');

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-sidebar', cells: [row] });
  root.replaceWith(block);
}
