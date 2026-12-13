/**
 * hero-article: full-bleed background photo with overlaid content.
 * Authoring: row 1 = background image (optional), row 2 = content
 * (categories/eyebrow, heading, author byline: name paragraph + date/read-time paragraph).
 * Images found anywhere in the block are used as the background.
 */
export default function decorate(block) {
  const media = document.createElement('div');
  media.className = 'hero-article-media';
  const content = document.createElement('div');
  content.className = 'hero-article-content';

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
    first.classList.add('hero-article-eyebrow');
  }

  // plain-text paragraphs after the heading form the byline (name, then date/read time)
  if (heading) {
    const bylineParas = [];
    let next = heading.nextElementSibling;
    while (next && next.tagName === 'P' && next.textContent.trim()
      && !next.querySelector('a, picture')) {
      bylineParas.push(next);
      next = next.nextElementSibling;
    }
    if (bylineParas.length) {
      const byline = document.createElement('div');
      byline.className = 'hero-article-byline';
      const text = document.createElement('div');
      text.className = 'hero-article-byline-text';
      bylineParas.forEach((p, i) => {
        p.classList.add(i === 0 ? 'hero-article-byline-name' : 'hero-article-byline-meta');
      });
      heading.after(byline);
      text.append(...bylineParas);
      byline.append(text);
    }
  }

  block.replaceChildren();
  if (media.children.length) {
    block.append(media);
  } else {
    block.classList.add('no-image');
  }
  block.append(content);
}
