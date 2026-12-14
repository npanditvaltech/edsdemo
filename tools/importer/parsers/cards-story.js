/* eslint-disable */
/* global WebImporter */
/**
 * Parser: cards-story
 * Source: .container > .grid-layout of a.article-card (plain) and
 * .grid-layout--2col of .card.card-body (light). Page instances may match an
 * enclosing div.container--narrow; only the grid itself is replaced.
 * Variant: 'cards-story (light)' when the grid sits in section.secondary-section or
 * is a .grid-layout--2col; plain otherwise.
 * Block (blocks/cards-story): one row per card [image | tag, heading (linked to
 * the card href), text, CTA link].
 */
const ROOT_SEL = '.grid-layout--2col, .grid-layout:has(> a.article-card), .grid-layout:has(> .article-card), .grid-layout:has(> .card)';

function findRoot(element) {
  try {
    if (element.matches(ROOT_SEL)) return element;
    return element.querySelector(ROOT_SEL) || element;
  } catch (e) {
    // :has unsupported: manual lookup
    if (element.classList.contains('grid-layout')) return element;
    return [...element.querySelectorAll('.grid-layout')]
      .find((g) => [...g.children].some((c) => c.matches('.article-card, .card'))) || element;
  }
}

function textP(document, text) {
  const p = document.createElement('p');
  p.textContent = text;
  return p;
}

export default function parse(element, { document }) {
  const root = findRoot(element);
  const cards = [...root.children].filter((c) => c.matches('a.article-card, .article-card, .card'));
  const cells = [];

  cards.forEach((card) => {
    const href = card.tagName === 'A' ? card.getAttribute('href') : null;
    const img = card.querySelector('img');
    const imageCell = img ? [img.closest('picture') || img] : '';

    const body = [];
    const tag = card.querySelector('.tag');
    if (tag && tag.textContent.trim()) body.push(textP(document, tag.textContent.trim()));

    const h = card.querySelector('h1, h2, h3, h4, h5, h6');
    if (h) {
      const heading = document.createElement(h.tagName.toLowerCase());
      if (href) {
        const a = document.createElement('a');
        a.href = href;
        a.textContent = h.textContent.trim();
        heading.append(a);
      } else {
        heading.textContent = h.textContent.trim();
      }
      body.push(heading);
    }

    card.querySelectorAll('p').forEach((p) => {
      if (p === tag || p.classList.contains('tag') || !p.textContent.trim()) return;
      if (p.closest('.tag')) return;
      body.push(textP(document, p.textContent.trim()));
    });

    // explicit CTA links inside non-link cards (light variant)
    if (!href) {
      card.querySelectorAll('a[href]').forEach((a) => {
        if (!a.textContent.trim()) return;
        const link = document.createElement('a');
        link.href = a.getAttribute('href');
        link.textContent = a.textContent.trim();
        const p = document.createElement('p');
        p.append(link);
        body.push(p);
      });
    }

    cells.push([imageCell, body.length ? body : '']);
  });

  if (!cells.length) cells.push(['', '']);

  const light = root.classList.contains('grid-layout--2col')
    || !!root.closest('section.secondary-section');
  const name = light ? 'cards-story (light)' : 'cards-story';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  root.replaceWith(block);
}
