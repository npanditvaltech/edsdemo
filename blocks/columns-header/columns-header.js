import { createOptimizedPicture } from '../../scripts/aem.js';

const TICKER_MIN_ITEMS = 3;
const TICKER_MAX_CHARS = 40;

/**
 * A ticker is a single row of several short, text-only cells (keyword strip).
 * @param {Element} block
 * @param {Element[]} rows
 * @returns {boolean}
 */
function isTicker(block, rows) {
  if (block.classList.contains('alt') || rows.length !== 1) return false;
  const cells = [...rows[0].children];
  return cells.length >= TICKER_MIN_ITEMS && cells.every((cell) => {
    const text = cell.textContent.trim();
    return text
      && text.length <= TICKER_MAX_CHARS
      && !cell.querySelector('picture, img, a, h1, h2, h3, h4, h5, h6, ul, ol');
  });
}

/**
 * Turns the row into a marquee track: each word is followed by a separator and the
 * group is cloned (hidden from assistive tech) so translateX(-50%) loops seamlessly.
 * @param {Element} block
 * @param {Element} row
 */
function decorateTicker(block, row) {
  block.classList.add('ticker');
  row.classList.replace('columns-header-row', 'columns-header-group');
  [...row.children].forEach((cell) => {
    cell.classList.add('columns-header-item');
    const sep = document.createElement('span');
    sep.className = 'columns-header-sep';
    sep.setAttribute('aria-hidden', 'true');
    sep.textContent = '·';
    cell.after(sep);
  });

  const track = document.createElement('div');
  track.className = 'columns-header-track';
  const clone = row.cloneNode(true);
  clone.setAttribute('aria-hidden', 'true');
  clone.inert = true;
  row.replaceWith(track);
  track.append(row, clone);
}

/**
 * Columns header: a single strip of side-by-side cells.
 * Default: text beside media (two-column row); a row of short words becomes a ticker.
 * `alt`: a row of photos (gallery strip).
 */
export default function decorate(block) {
  const rows = [...block.children];
  const first = rows[0];
  const count = first ? first.children.length : 0;
  block.classList.add(`columns-header-${count}-cols`);

  rows.forEach((row) => {
    row.classList.add('columns-header-row');
    [...row.children].forEach((cell) => {
      const hasPicture = cell.querySelector('picture');
      if (!cell.textContent.trim() && !hasPicture) {
        cell.remove();
        return;
      }
      cell.classList.add(hasPicture && cell.textContent.trim() === ''
        ? 'columns-header-img-col'
        : 'columns-header-text-col');
    });
  });

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });

  const liveRows = [...block.children];
  if (isTicker(block, liveRows)) decorateTicker(block, liveRows[0]);
}
