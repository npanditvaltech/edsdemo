/**
 * hero-page: full-bleed background photo with overlaid content.
 * Authoring: row 1 = background image (optional), row 2 = content
 * (eyebrow, heading, intro text, CTAs).
 * Images found anywhere in the block are used as the background.
 */
export default function decorate(block) {
  const media = document.createElement('div');
  media.className = 'hero-page-media';
  const content = document.createElement('div');
  content.className = 'hero-page-content';

  const picture = block.querySelector('picture');
  if (picture) {
    const holder = picture.closest('p');
    media.append(picture);
    if (holder && !holder.textContent.trim() && !holder.children.length) holder.remove();
  }

  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => {
      if (cell.textContent.trim() || cell.querySelector('img, picture')) {
        content.append(...cell.childNodes);
      }
    });
  });

  // a short paragraph before the heading is the eyebrow/tag
  const heading = content.querySelector('h1, h2, h3, h4, h5, h6');
  const first = content.firstElementChild;
  if (heading && first && first !== heading && first.tagName === 'P'
    && !first.querySelector('picture') && first.textContent.trim().length <= 60) {
    first.classList.add('hero-page-eyebrow');
  }

  // group the CTA paragraphs into one row (source .button-group)
  const ctas = [...content.querySelectorAll(':scope > p.button-wrapper')];
  if (ctas.length) {
    const actions = document.createElement('div');
    actions.className = 'hero-page-actions';
    ctas[0].before(actions);
    actions.append(...ctas);
  }

  block.replaceChildren();
  if (media.children.length) {
    block.append(media);
  } else {
    block.classList.add('no-image');
  }
  block.append(content);
}
