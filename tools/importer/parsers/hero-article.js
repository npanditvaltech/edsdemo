/* eslint-disable */
/* global WebImporter */
/**
 * Parser: hero-article
 * Source: section.hero-section (not --full) on blog articles. The catalog page
 * instance matches div.hero-bg inside the section, so the real root is resolved
 * upward to the enclosing section.
 * Block rows (blocks/hero-article): row 1 = background image, row 2 = category
 * eyebrow, H1, byline (author name + date/read-time).
 * The byline avatar is not carried: the block has no avatar slot and would render
 * it as a second full-size image.
 */
function findRoot(element) {
  const sel = 'section.hero-section:not(.hero-section--full)';
  if (element.matches && element.matches(sel)) return element;
  return element.closest(sel) || element.querySelector(sel) || element;
}

export default function parse(element, { document }) {
  const root = findRoot(element);
  const cells = [];

  // Row 1: background image
  const img = root.querySelector('.hero-bg img') || (element.matches('img') ? element : element.querySelector('img'));
  if (img) cells.push([img.closest('picture') || img]);

  // Row 2: content
  const contentRoot = root.querySelector('.hero-content') || root;
  const content = [];
  const tag = contentRoot.querySelector('.tag');
  if (tag && tag.textContent.trim()) {
    const p = document.createElement('p');
    p.textContent = tag.textContent.trim();
    content.push(p);
  }
  const heading = contentRoot.querySelector('h1, h2');
  if (heading) content.push(heading);

  const byline = contentRoot.querySelector('.article-byline');
  if (byline) {
    const name = byline.querySelector('.article-byline-name');
    const meta = byline.querySelector('.article-byline-meta');
    [name, meta].forEach((el) => {
      if (el && el.textContent.trim()) {
        const p = document.createElement('p');
        p.textContent = el.textContent.trim();
        content.push(p);
      }
    });
  } else {
    contentRoot.querySelectorAll('p').forEach((p) => {
      if (p === tag || !p.textContent.trim()) return;
      content.push(p);
    });
  }
  if (content.length) cells.push([content]);

  if (!cells.length) cells.push(['']);
  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-article', cells });
  if (root !== element && root.contains(element)) {
    // matched element is inside the hero section: the section becomes a bare
    // wrapper holding only the block (no other content survives)
    root.replaceChildren(block);
  } else {
    root.replaceWith(block);
  }
}
