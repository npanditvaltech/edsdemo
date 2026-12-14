/* eslint-disable */
/* global WebImporter */
/**
 * Parser: tabs-activity
 * Source: .tab-menu (buttons with data-tab="tab-<id>"). Panes are #tab-<id>
 * elements that are either direct siblings of .tab-menu (about) or inside the next
 * sibling div within .tab-container (home, adventures, basecamp, expeditions, gear).
 * Block (blocks/tabs-activity): one row per tab [label | panel content].
 * Panel content is plain content (no nested blocks / fragments). Panes and their
 * emptied wrapper div are removed from the DOM.
 */

function textP(document, text, tagName = 'p') {
  const el = document.createElement(tagName);
  el.textContent = text;
  return el;
}

function findPane(menu, id, document) {
  if (!id) return null;
  const scope = menu.closest('.tab-container') || menu.parentElement || document;
  let pane = null;
  try {
    pane = scope.querySelector(`#${CSS.escape(id)}`);
  } catch (e) {
    pane = [...scope.querySelectorAll('[id]')].find((el) => el.id === id) || null;
  }
  if (!pane) {
    pane = [...document.querySelectorAll('[id]')].find((el) => el.id === id) || null;
  }
  return pane;
}

// Article card (a.article-card) -> image, tag, linked heading, text
function cardContent(card, document) {
  const out = [];
  const href = card.getAttribute('href') || (card.querySelector('a[href]') || {}).href;
  const img = card.querySelector('img');
  if (img) out.push(img.closest('picture') || img);
  card.querySelectorAll('.tag').forEach((t) => {
    if (t.textContent.trim()) out.push(textP(document, t.textContent.trim()));
  });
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
    out.push(heading);
  }
  card.querySelectorAll('p').forEach((p) => {
    if (!p.textContent.trim() || p.classList.contains('tag')) return;
    out.push(textP(document, p.textContent.trim()));
  });
  return out;
}

// Team profile -> image, name (strong), role, bio paragraphs
function profileContent(profile, document) {
  const out = [];
  const img = profile.querySelector('.profile-circle img, img');
  if (img) out.push(img.closest('picture') || img);
  const name = profile.querySelector('.profile-name');
  if (name && name.textContent.trim()) {
    const p = document.createElement('p');
    const strong = document.createElement('strong');
    strong.textContent = name.textContent.trim();
    p.append(strong);
    out.push(p);
  }
  profile.querySelectorAll('p').forEach((p) => {
    if (p === name || !p.textContent.trim()) return;
    out.push(p);
  });
  return out;
}

function paneContent(pane, document) {
  const cards = [...pane.querySelectorAll('a.article-card, .article-card')]
    .filter((c) => !c.parentElement.closest('.article-card'));
  if (cards.length) return cards.flatMap((c) => cardContent(c, document));
  const profiles = [...pane.querySelectorAll('.team-profile-grid, .team-profile-row')]
    .filter((p) => !p.parentElement.closest('.team-profile-grid, .team-profile-row'));
  if (profiles.length) return profiles.flatMap((p) => profileContent(p, document));
  // generic fallback: keep meaningful elements in document order
  const out = [];
  pane.querySelectorAll('img, h1, h2, h3, h4, h5, h6, p, ul, ol').forEach((el) => {
    if (out.some((o) => o.contains && o.contains(el))) return;
    if (el.tagName === 'IMG') out.push(el.closest('picture') || el);
    else if (el.textContent.trim()) out.push(el);
  });
  return out;
}

export default function parse(element, { document }) {
  const menu = (element.matches && element.matches('.tab-menu'))
    ? element
    : (element.querySelector('.tab-menu') || element);
  const cells = [];
  const panes = [];

  menu.querySelectorAll('button, [role="tab"], a.tab-menu-link').forEach((btn) => {
    const label = btn.textContent.trim();
    if (!label) return;
    let id = btn.getAttribute('data-tab') || btn.getAttribute('aria-controls') || '';
    if (!id && btn.getAttribute('href') && btn.getAttribute('href').startsWith('#')) {
      id = btn.getAttribute('href').slice(1);
    }
    const pane = findPane(menu, id, document);
    const content = pane ? paneContent(pane, document) : [];
    if (pane) panes.push(pane);
    cells.push([label, content.length ? content : '']);
  });

  if (!cells.length) cells.push(['', '']);
  const block = WebImporter.Blocks.createBlock(document, { name: 'tabs-activity', cells });

  // Remove panes and any wrapper div they leave empty (never the tab container itself)
  const wrappers = new Set();
  panes.forEach((pane) => {
    const parent = pane.parentElement;
    pane.remove();
    if (parent && parent !== menu.parentElement && !parent.classList.contains('tab-container')
      && !parent.classList.contains('container') && parent.tagName === 'DIV') {
      wrappers.add(parent);
    }
  });
  wrappers.forEach((w) => {
    if (!w.textContent.trim() && !w.querySelector('img, picture')) w.remove();
  });

  menu.replaceWith(block);
}
