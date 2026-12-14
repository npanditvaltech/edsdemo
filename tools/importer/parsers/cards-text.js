/* eslint-disable */
/* global WebImporter */
/**
 * Parser: cards-text
 * Source: .container > .grid-layout of .card.card-body (about, destinations, gear,
 * sustainability).
 * Block (blocks/cards-text): one row per card, single cell [heading + text].
 */
function findRoot(element) {
  if (element.classList && element.classList.contains('grid-layout')
    && [...element.children].some((c) => c.matches('.card'))) return element;
  return [...element.querySelectorAll('.grid-layout')]
    .find((g) => [...g.children].some((c) => c.matches('.card'))) || element;
}

export default function parse(element, { document }) {
  const root = findRoot(element);
  // .grid-layout--2col card grids belong to cards-story (light); the shared
  // cards-text selector also matches them, so leave them untouched here.
  if (root.classList.contains('grid-layout--2col')) return;
  let cards = [...root.children].filter((c) => c.matches('.card.card-body, .card'));
  if (!cards.length) cards = [...root.querySelectorAll('.card-body')];
  const cells = [];

  cards.forEach((card) => {
    const content = [];
    card.querySelectorAll('h1, h2, h3, h4, h5, h6, p, ul, ol, a.button, a[class*="button"]').forEach((el) => {
      if (content.some((c) => c.contains(el))) return;
      if (!el.textContent.trim()) return;
      if (el.tagName === 'A') {
        const p = document.createElement('p');
        const a = document.createElement('a');
        a.href = el.getAttribute('href');
        a.textContent = el.textContent.trim();
        p.append(a);
        content.push(p);
        return;
      }
      content.push(el);
    });
    if (content.length) cells.push([content]);
  });

  if (!cells.length) cells.push(['']);
  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-text', cells });
  root.replaceWith(block);
}
