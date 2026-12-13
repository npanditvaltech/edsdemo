// The source site switches between its mobile and desktop header at 1025px.
const isDesktop = window.matchMedia('(min-width: 1025px)');
// Delay before a hovered megamenu closes after the pointer leaves it (matches source).
const CLOSE_DELAY = 200;

/**
 * Fetches the nav fragment. Tries the local content tree first, then the site root
 * (Document Authoring / Edge Delivery), independent of page metadata.
 * @returns {Promise<Document|null>} parsed fragment document
 */
async function fetchNavFragment() {
  let resp = await fetch('/content/nav.plain.html');
  if (!resp.ok) resp = await fetch('/nav.plain.html');
  if (!resp.ok) return null;
  const html = await resp.text();
  const doc = new DOMParser().parseFromString(html, 'text/html');
  // resolve relative media against the fragment URL, not the current page
  const base = new URL(resp.url || '/nav.plain.html', window.location.href);
  doc.querySelectorAll('img[src]').forEach((img) => {
    img.setAttribute('src', new URL(img.getAttribute('src'), base).href);
  });
  doc.querySelectorAll('source[srcset]').forEach((source) => {
    source.setAttribute('srcset', new URL(source.getAttribute('srcset'), base).href);
  });
  return doc;
}

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

/**
 * Text of a list item, ignoring nested lists.
 * @param {Element} li list item
 * @returns {string}
 */
function ownText(li) {
  const clone = li.cloneNode(true);
  clone.querySelectorAll('ul, ol').forEach((list) => list.remove());
  return clone.textContent.replace(/\s+/g, ' ').trim();
}

/**
 * Builds the brand link (logo image + wordmark) from the first fragment section.
 * @param {Element} section brand section
 * @returns {Element|null}
 */
function buildBrand(section) {
  if (!section) return null;
  const source = section.querySelector('a');
  const link = el('a', 'nav-logo', { href: source ? source.getAttribute('href') : '/' });
  const icon = el('span', 'nav-logo-icon');
  const text = el('span', 'nav-logo-text');
  const nodes = source ? [...source.childNodes] : [...section.childNodes];
  nodes.forEach((node) => {
    if (node.nodeType === Node.ELEMENT_NODE && (node.matches('img, picture') || node.querySelector('img'))) {
      icon.append(node);
    } else {
      text.append(node);
    }
  });
  if (icon.childNodes.length) link.append(icon);
  if (text.textContent.trim()) {
    // trim whitespace-only text at the edges of the wordmark
    const isBlank = (node) => node && node.nodeType === Node.TEXT_NODE && !node.textContent.trim();
    while (isBlank(text.firstChild)) text.firstChild.remove();
    while (isBlank(text.lastChild)) text.lastChild.remove();
    link.append(text);
  }
  return link;
}

/**
 * Builds a card link (title + description) from a fragment list item.
 * @param {Element} li list item containing a link and an optional description
 * @param {string} variant class prefix for the card
 * @returns {Element}
 */
function buildCard(li, variant) {
  const source = li.querySelector(':scope > a, :scope > p > a, :scope > strong > a');
  const card = el('a', variant, { href: source.getAttribute('href') });
  const title = el('span', `${variant}-title`);
  title.textContent = source.textContent.trim();
  card.append(title);
  const descParts = [];
  li.childNodes.forEach((node) => {
    if (node === source || (node.nodeType === Node.ELEMENT_NODE && node.contains(source))) return;
    if (node.nodeType === Node.ELEMENT_NODE && node.matches('ul, ol')) return;
    const txt = node.textContent.replace(/\s+/g, ' ').trim();
    if (txt) descParts.push(txt);
  });
  if (descParts.length) {
    const desc = el('span', `${variant}-desc`);
    desc.textContent = descParts.join(' ');
    card.append(desc);
  }
  return card;
}

/**
 * Builds a megamenu panel from the nested list of a top-level nav item.
 * Items with a link become cards; items without a link but with a nested list
 * become labelled groups shown beside the cards.
 * @param {Element} list nested list
 * @returns {Element}
 */
function buildPanel(list) {
  const panel = el('div', 'nav-megamenu');
  const container = el('div', 'nav-megamenu-container');
  const cards = [];
  const groups = [];
  [...list.children].forEach((li) => {
    const sublist = li.querySelector(':scope > ul, :scope > ol');
    const hasOwnLink = li.querySelector(':scope > a, :scope > p > a, :scope > strong > a');
    if (sublist && !hasOwnLink) {
      const group = el('div', 'nav-megamenu-group');
      const label = el('p', 'nav-megamenu-section-label');
      label.textContent = ownText(li);
      const grid = el('div', 'nav-megamenu-group-grid');
      [...sublist.children]
        .filter((item) => item.querySelector('a'))
        .forEach((item) => grid.append(buildCard(item, 'nav-megamenu-article')));
      group.append(label, grid);
      groups.push(group);
    } else if (hasOwnLink) {
      cards.push(buildCard(li, 'nav-megamenu-link'));
    }
  });

  if (groups.length) {
    const split = el('div', 'nav-megamenu-split');
    const pages = el('div', 'nav-megamenu-pages');
    pages.append(...cards);
    const groupWrap = el('div', 'nav-megamenu-groups');
    groupWrap.append(...groups);
    split.append(pages, groupWrap);
    container.append(split);
  } else {
    const grid = el('div', 'nav-megamenu-grid');
    grid.style.setProperty('--nav-megamenu-cols', Math.min(Math.max(cards.length, 1), 4));
    grid.append(...cards);
    container.append(grid);
  }
  panel.append(container);
  return panel;
}

function setItemOpen(item, open) {
  item.classList.toggle('is-open', open);
  const trigger = item.querySelector(':scope > .nav-megamenu-trigger');
  if (trigger) trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
}

function closeAllItems(menu, except = null) {
  menu.querySelectorAll('.nav-megamenu-item.is-open').forEach((item) => {
    if (item !== except) setItemOpen(item, false);
  });
}

/**
 * Builds the main menu from the second fragment section.
 * @param {Element} section menu section
 * @returns {Element}
 */
function buildMenu(section) {
  const nav = el('nav', 'nav-menu', { id: 'nav-menu', 'aria-label': 'Main navigation' });
  const list = el('ul', 'nav-menu-list');
  const sourceList = section ? section.querySelector('ul') : null;
  if (sourceList) {
    [...sourceList.children].forEach((li) => {
      const item = el('li', 'nav-menu-item');
      const sublist = li.querySelector(':scope > ul, :scope > ol');
      if (sublist) {
        item.classList.add('nav-megamenu-item');
        const trigger = el('button', 'nav-link nav-megamenu-trigger', {
          type: 'button', 'aria-expanded': 'false', 'aria-haspopup': 'true',
        });
        const label = el('span', 'nav-link-label');
        label.textContent = ownText(li);
        trigger.append(label, el('span', 'nav-caret', { 'aria-hidden': 'true' }));
        item.append(trigger, buildPanel(sublist));
      } else {
        const source = li.querySelector('a');
        if (!source) return;
        const link = el('a', 'nav-link', { href: source.getAttribute('href') });
        link.textContent = source.textContent.trim();
        item.append(link);
      }
      list.append(item);
    });
  }
  nav.append(list);
  return nav;
}

/**
 * Builds the right-hand tools (call-to-action links) from the third fragment section.
 * @param {Element} section tools section
 * @returns {Element}
 */
function buildTools(section) {
  const tools = el('div', 'nav-right');
  if (!section) return tools;
  section.querySelectorAll('a').forEach((source) => {
    const cta = el('a', 'nav-cta', { href: source.getAttribute('href') });
    const label = el('span', 'nav-cta-label');
    label.textContent = source.textContent.trim();
    cta.append(label);
    tools.append(cta);
  });
  return tools;
}

function buildHamburger() {
  const wrapper = el('div', 'nav-hamburger');
  const button = el('button', 'nav-hamburger-button', {
    type: 'button',
    'aria-label': 'Toggle navigation',
    'aria-expanded': 'false',
    'aria-controls': 'nav-menu',
  });
  const ns = 'http://www.w3.org/2000/svg';
  const bars = document.createElementNS(ns, 'svg');
  bars.setAttribute('class', 'nav-icon-hamburger');
  bars.setAttribute('viewBox', '0 0 24 24');
  bars.setAttribute('width', '24');
  bars.setAttribute('height', '24');
  bars.setAttribute('aria-hidden', 'true');
  [6, 11, 16].forEach((y) => {
    const rect = document.createElementNS(ns, 'rect');
    rect.setAttribute('x', '3');
    rect.setAttribute('y', String(y));
    rect.setAttribute('width', '18');
    rect.setAttribute('height', '2');
    rect.setAttribute('fill', 'currentColor');
    bars.append(rect);
  });
  const close = document.createElementNS(ns, 'svg');
  close.setAttribute('class', 'nav-icon-close');
  close.setAttribute('viewBox', '0 0 24 24');
  close.setAttribute('width', '24');
  close.setAttribute('height', '24');
  close.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', 'M5 5L19 19M19 5L5 19');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '2');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('fill', 'none');
  close.append(path);
  button.append(bars, close);
  wrapper.append(button);
  return wrapper;
}

function setMenuOpen(menu, hamburgerButton, open) {
  menu.classList.toggle('is-open', open);
  hamburgerButton.setAttribute('aria-expanded', open ? 'true' : 'false');
}

/**
 * Wires desktop hover/focus and mobile tap behavior for the megamenu items.
 * @param {Element} menu nav element
 */
function wireMegamenus(menu) {
  const timers = new Map();
  menu.querySelectorAll('.nav-megamenu-item').forEach((item) => {
    const trigger = item.querySelector(':scope > .nav-megamenu-trigger');
    item.addEventListener('mouseenter', () => {
      if (!isDesktop.matches) return;
      clearTimeout(timers.get(item));
      closeAllItems(menu, item);
      setItemOpen(item, true);
    });
    item.addEventListener('mouseleave', () => {
      if (!isDesktop.matches) return;
      timers.set(item, setTimeout(() => {
        // a focused item (clicked or tabbed into) stays open until focus leaves it
        if (!item.contains(document.activeElement)) setItemOpen(item, false);
      }, CLOSE_DELAY));
    });
    trigger.addEventListener('click', () => {
      if (isDesktop.matches) {
        // desktop: a click (or Enter) opens the panel; hover-out / Escape closes it
        closeAllItems(menu, item);
        setItemOpen(item, true);
      } else {
        // mobile: accordion toggle
        setItemOpen(item, !item.classList.contains('is-open'));
      }
    });
  });
  // desktop: keyboard focus inside an item opens its panel (like the source's :focus-within)
  menu.addEventListener('focusin', (e) => {
    if (!isDesktop.matches || menu.dataset.suppressFocusOpen === 'true') return;
    const item = e.target.closest('.nav-megamenu-item');
    if (!item) return;
    clearTimeout(timers.get(item));
    closeAllItems(menu, item);
    setItemOpen(item, true);
  });
  // desktop: close a keyboard-opened panel when focus leaves it
  menu.addEventListener('focusout', (e) => {
    if (!isDesktop.matches) return;
    const item = e.target.closest('.nav-megamenu-item');
    if (item && !item.contains(e.relatedTarget) && !item.matches(':hover')) setItemOpen(item, false);
  });
}

/**
 * loads and decorates the header, mainly the nav
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const fragment = await fetchNavFragment();
  block.textContent = '';
  if (!fragment) return;

  const sections = [...fragment.body.children].filter((child) => child.tagName === 'DIV');
  const [brandSection, menuSection, toolsSection] = sections;

  const wrapper = el('div', 'nav-wrapper');
  const container = el('div', 'nav-container');
  const inner = el('div', 'nav-inner');

  const brand = buildBrand(brandSection);
  const hamburger = buildHamburger();
  const menu = buildMenu(menuSection);
  const tools = buildTools(toolsSection);

  // hamburger precedes the menu in DOM (focus order on mobile); CSS orders it visually last
  if (brand) inner.append(brand);
  inner.append(hamburger, menu, tools);
  container.append(inner);
  wrapper.append(container);
  block.append(wrapper);

  const hamburgerButton = hamburger.querySelector('button');
  hamburgerButton.addEventListener('click', () => {
    setMenuOpen(menu, hamburgerButton, !menu.classList.contains('is-open'));
  });

  wireMegamenus(menu);

  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const openItem = menu.querySelector('.nav-megamenu-item.is-open');
    if (openItem) {
      setItemOpen(openItem, false);
      // return focus to the trigger without re-opening the panel
      menu.dataset.suppressFocusOpen = 'true';
      openItem.querySelector('.nav-megamenu-trigger').focus();
      delete menu.dataset.suppressFocusOpen;
    } else if (!isDesktop.matches && menu.classList.contains('is-open')) {
      setMenuOpen(menu, hamburgerButton, false);
      hamburgerButton.focus();
    }
  });

  // reset state when crossing the desktop/mobile breakpoint
  isDesktop.addEventListener('change', () => {
    closeAllItems(menu);
    setMenuOpen(menu, hamburgerButton, false);
  });
}
