import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * Story cards: each row is one card (image cell | body cell with tag, title, teaser).
 * When the card has one destination link, the whole card becomes clickable.
 */
export default function decorate(block) {
  const ul = document.createElement('ul');

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-story-card';
    while (row.firstElementChild) li.append(row.firstElementChild);

    [...li.children].forEach((cell) => {
      if (!cell.textContent.trim() && !cell.querySelector('picture, img')) {
        cell.remove();
        return;
      }
      const onlyPicture = cell.querySelector('picture')
        && cell.textContent.trim() === '';
      cell.className = onlyPicture ? 'cards-story-card-image' : 'cards-story-card-body';
    });

    if (!li.children.length) return;

    const body = li.querySelector('.cards-story-card-body');
    if (body) {
      // a short paragraph before the heading is the tag/eyebrow
      const heading = body.querySelector('h1, h2, h3, h4, h5, h6');
      const first = body.firstElementChild;
      if (heading && first && first !== heading && first.tagName === 'P'
        && !first.querySelector('picture') && first.textContent.trim().length <= 40) {
        first.classList.add('cards-story-card-tag');
      }
    }

    // make the whole card clickable when it has exactly one distinct destination
    const hrefs = [...new Set([...li.querySelectorAll('a[href]')].map((a) => a.href))];
    if (hrefs.length === 1) {
      const link = li.querySelector('a[href]');
      link.classList.add('cards-story-card-link');
      li.classList.add('cards-story-card-linked');
    }

    ul.append(li);
  });

  ul.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });

  block.replaceChildren(ul);
}
