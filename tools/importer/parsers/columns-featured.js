/* eslint-disable */
/* global WebImporter */
/**
 * Parser: columns-featured
 * Source: .featured-article (page instances match the enclosing <section>; only the
 * .featured-article root is replaced so surrounding section content stays as
 * default content).
 * Block (blocks/columns-featured): one row [image | tag, heading, text, button link].
 */
function findRoot(element, selector) {
  if (element.matches && element.matches(selector)) return element;
  return element.querySelector(selector) || element.closest(selector) || element;
}

export default function parse(element, { document }) {
  const root = findRoot(element, '.featured-article');

  // Image cell
  const imageCell = [];
  const img = root.querySelector('.featured-article-image img') || root.querySelector('img');
  if (img) imageCell.push(img.closest('picture') || img);

  // Content cell: the child of root that is not the image wrapper
  const imageWrap = img ? (img.closest('.featured-article-image') || img) : null;
  // The importer can wrap whitespace around the image link in <span>s, so pick the child that
  // holds the text (a heading or paragraph), not simply the first non-image child.
  const candidates = [...root.children].filter((c) => c !== imageWrap && !(imageWrap && c.contains(imageWrap)));
  const body = candidates.find((c) => c.querySelector('h1, h2, h3, h4, p'))
    || candidates.find((c) => c.textContent.trim())
    || root;
  const contentCell = [];
  const tag = body.querySelector('.tag');
  if (tag && tag.textContent.trim()) {
    const p = document.createElement('p');
    p.textContent = tag.textContent.trim();
    contentCell.push(p);
  }
  const heading = body.querySelector('h1, h2, h3, h4');
  if (heading) contentCell.push(heading);
  body.querySelectorAll('p').forEach((p) => {
    if (p === tag || !p.textContent.trim() || p.closest('.featured-article-footer')) return;
    contentCell.push(p);
  });
  body.querySelectorAll('.featured-article-footer a[href], a.button[href]').forEach((a) => {
    if (contentCell.some((n) => n.contains(a))) return;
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
    contentCell.push(p);
  });

  const cells = [[imageCell.length ? imageCell : '', contentCell.length ? contentCell : '']];
  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-featured', cells });
  root.replaceWith(block);
}
