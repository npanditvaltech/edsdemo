/* eslint-disable */
/* global WebImporter */
/**
 * Parser: hero-page
 * Source: section.hero-section.hero-section--full (about, adventures, community,
 * field-notes, gear, sustainability).
 * Block rows (blocks/hero-page): row 1 = background image, row 2 = eyebrow tag,
 * H1, lead paragraph, CTA links.
 */
function findRoot(element, selector) {
  if (element.matches && element.matches(selector)) return element;
  return element.querySelector(selector) || element.closest(selector) || element;
}

export default function parse(element, { document }) {
  const root = findRoot(element, 'section.hero-section--full');
  const cells = [];

  // Row 1: background image (optional)
  const img = root.querySelector('.hero-bg img, :scope > img, picture img');
  if (img) {
    const picture = img.closest('picture') || img;
    cells.push([picture]);
  }

  // Row 2: content
  const inner = root.querySelector('.hero-content-inner, .hero-content') || root;
  const content = [];
  const tag = inner.querySelector('.tag');
  if (tag && tag.textContent.trim()) {
    const p = document.createElement('p');
    p.textContent = tag.textContent.trim();
    content.push(p);
  }
  const heading = inner.querySelector('h1, h2');
  if (heading) content.push(heading);
  inner.querySelectorAll('p').forEach((p) => {
    if (p === tag || p.classList.contains('tag')) return;
    if (!p.textContent.trim()) return;
    if (p.closest('.button-group')) return;
    content.push(p);
  });
  inner.querySelectorAll('.button-group a[href], a.button[href]').forEach((a) => {
    if (content.some((n) => n.contains && n.contains(a))) return;
    const link = document.createElement('a');
    link.href = a.getAttribute('href');
    link.textContent = a.textContent.trim();
    const p = document.createElement('p');
    // Primary buttons are wrapped in <strong>, ghost (secondary) buttons in <em>.
    const cls = a.className || '';
    let wrap = null;
    if (/button--ghost/.test(cls)) wrap = document.createElement('em');
    else if (/(^|\s)accent-button(\s|$)/.test(cls)) { wrap = document.createElement('strong'); wrap.append(document.createElement('em')); } // accent: <strong><em>
    else if (/(^|\s)button(\s|$)/.test(cls)) wrap = document.createElement('strong');
    if (wrap) { (wrap.querySelector('em') || wrap).append(link); p.append(wrap); } else p.append(link);
    content.push(p);
  });
  if (content.length) cells.push([content]);

  if (!cells.length) cells.push(['']);
  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-page', cells });
  root.replaceWith(block);
}
