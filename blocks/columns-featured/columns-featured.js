import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * Featured teaser: image cell | content cell (tag, heading, intro, CTA).
 * Either cell order is supported; image-only cells get the media class.
 */
export default function decorate(block) {
  [...block.children].forEach((row) => {
    row.classList.add('columns-featured-row');
    [...row.children].forEach((cell) => {
      const hasPicture = cell.querySelector('picture');
      if (hasPicture && cell.textContent.trim() === '') {
        cell.className = 'columns-featured-media';
        return;
      }
      if (!cell.textContent.trim() && !hasPicture) {
        cell.remove();
        return;
      }
      cell.className = 'columns-featured-content';
      const heading = cell.querySelector('h1, h2, h3, h4, h5, h6');
      const first = cell.firstElementChild;
      if (heading && first && first !== heading && first.tagName === 'P'
        && !first.querySelector('a, picture') && first.textContent.trim().length <= 40) {
        first.classList.add('columns-featured-tag');
      }
    });
  });

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });
}
