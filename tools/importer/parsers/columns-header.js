/* eslint-disable */
/* global WebImporter */
/**
 * Parser: columns-header
 * Source roots (page instances may match an enclosing <section>):
 *  - .ticker-strip                 -> plain: one cell per word (separators skipped,
 *                                     duplicated loop half dropped)
 *  - .grid-layout.tablet-1-column  -> plain: [text cell | image cell]
 *  - .grid-layout.grid-images      -> 'columns-header (alt)': one image per cell
 * Block (blocks/columns-header): a single row of side-by-side cells.
 */
const ROOT_SEL = '.ticker-strip, .grid-layout.grid-images, .grid-layout.tablet-1-column';

function findRoot(element) {
  if (element.matches && element.matches(ROOT_SEL)) return element;
  return element.querySelector(ROOT_SEL) || element;
}

function tickerCells(root) {
  const track = root.querySelector('.ticker-track') || root;
  let words = [...track.querySelectorAll('span')]
    .filter((s) => !s.classList.contains('ticker-sep'))
    .filter((s) => !s.querySelector('span'))
    .map((s) => s.textContent.trim())
    .filter((t) => t && t !== '·' && t !== '•' && t !== '|');
  // html2md preprocessing can unwrap the spans into plain text; fall back to
  // splitting the track text on the separator glyph
  if (words.length < 2) {
    const split = (track.textContent || '').split(/[·•]/).map((t) => t.replace(/\s+/g, ' ').trim()).filter(Boolean);
    if (split.length > words.length) words = split;
  }
  // the track repeats its items once so the CSS loop is seamless: drop the copy
  const half = words.length / 2;
  if (words.length > 1 && Number.isInteger(half)
    && words.slice(0, half).join('\u0000') === words.slice(half).join('\u0000')) {
    words = words.slice(0, half);
  }
  return words;
}

function imageCells(root) {
  return [...root.querySelectorAll('img')].map((img) => img.closest('picture') || img);
}

function splitCells(root) {
  // each direct child of the grid is a column; image-only children become image cells
  const cells = [];
  [...root.children].forEach((child) => {
    if (child.matches('img, picture')) {
      cells.push(child);
      return;
    }
    if (!child.textContent.trim()) {
      const img = child.querySelector('img');
      if (img) cells.push(img.closest('picture') || img);
      return;
    }
    const content = [];
    child.querySelectorAll('h1, h2, h3, h4, h5, h6, p, ul, ol, img, a.button, a[class*="button"]').forEach((el) => {
      if (content.some((c) => c.contains && c.contains(el))) return;
      if (el.tagName === 'IMG') {
        content.push(el.closest('picture') || el);
      } else if (el.tagName === 'A') {
        const p = child.ownerDocument.createElement('p');
        const a = child.ownerDocument.createElement('a');
        a.href = el.getAttribute('href');
        a.textContent = el.textContent.trim();
        p.append(a);
        content.push(p);
      } else if (el.textContent.trim()) {
        content.push(el);
      }
    });
    cells.push(content.length ? content : child);
  });
  return cells;
}

export default function parse(element, { document }) {
  const root = findRoot(element);
  let name = 'columns-header';
  let row;

  if (root.classList.contains('ticker-strip') || root.querySelector('.ticker-track')) {
    row = tickerCells(root);
  } else if (root.classList.contains('grid-images')) {
    name = 'columns-header (alt)';
    row = imageCells(root);
  } else {
    row = splitCells(root);
  }

  if (!row.length) row = [''];
  const rows = [row];

  // Photo strip: the source's wide photo below the strip (div.utility-margin-top-lg >
  // img.gallery-img--wide) becomes a second, full-width row of the same block.
  if (name === 'columns-header (alt)') {
    const next = root.nextElementSibling;
    const wide = next && next.matches('.utility-margin-top-lg') && next.querySelector('img.gallery-img--wide');
    if (wide) {
      rows.push([wide.closest('picture') || wide]);
      next.remove();
    }
  }

  const block = WebImporter.Blocks.createBlock(document, { name, cells: rows });
  root.replaceWith(block);
}
