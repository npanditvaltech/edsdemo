/**
 * Fetches the footer fragment. Tries the local content tree first, then the site root
 * (Document Authoring / Edge Delivery), independent of page metadata.
 * @returns {Promise<Document|null>} parsed fragment document
 */
async function fetchFooterFragment() {
  let resp = await fetch('/content/footer.plain.html');
  if (!resp.ok) resp = await fetch('/footer.plain.html');
  if (!resp.ok) return null;
  const html = await resp.text();
  const doc = new DOMParser().parseFromString(html, 'text/html');
  // resolve relative media against the fragment URL, not the current page
  const base = new URL(resp.url || '/footer.plain.html', window.location.href);
  doc.querySelectorAll('img[src]').forEach((img) => {
    img.setAttribute('src', new URL(img.getAttribute('src'), base).href);
  });
  doc.querySelectorAll('source[srcset]').forEach((source) => {
    source.setAttribute('srcset', new URL(source.getAttribute('srcset'), base).href);
  });
  return doc;
}

function el(tag, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  return node;
}

const isHeading = (node) => /^H[1-6]$/.test(node.tagName);

/**
 * True when a paragraph holds only an image (optionally wrapped in a picture or link).
 * @param {Element} node element to test
 * @returns {boolean}
 */
function isImageOnly(node) {
  return node.tagName === 'P' && !!node.querySelector('img') && !node.textContent.trim();
}

/**
 * Splits a fragment section into column groups: content before the first heading forms
 * one group, then each heading starts a new group.
 * @param {Element} section fragment section
 * @returns {Element[][]} groups of child elements
 */
function splitByHeadings(section) {
  const groups = [];
  let current = [];
  [...section.children].forEach((child) => {
    if (isHeading(child) && current.length) {
      groups.push(current);
      current = [];
    }
    current.push(child);
  });
  if (current.length) groups.push(current);
  return groups;
}

/**
 * Builds one footer column from a group of fragment elements.
 * @param {Element[]} nodes elements of the column
 * @returns {HTMLElement} column element
 */
function buildColumn(nodes) {
  const column = el('div', 'footer-column');
  for (let i = 0; i < nodes.length; i += 1) {
    const node = nodes[i];
    if (isImageOnly(node)) {
      // image paragraph + the paragraph after it form the logo lockup
      column.classList.add('footer-brand');
      const logo = el('div', 'footer-logo');
      const icon = el('span', 'footer-logo-icon');
      icon.append(...node.childNodes);
      logo.append(icon);
      const next = nodes[i + 1];
      if (next && next.tagName === 'P' && !next.querySelector('a, img')) {
        next.className = 'footer-logo-text';
        logo.append(next);
        i += 1;
      }
      column.append(logo);
    } else if (isHeading(node)) {
      node.classList.add('footer-col-heading');
      column.append(node);
    } else if (node.tagName === 'UL' || node.tagName === 'OL') {
      node.classList.add('footer-links');
      node.querySelectorAll('a').forEach((a) => a.classList.add('footer-link'));
      column.append(node);
    } else {
      if (node.tagName === 'P') node.classList.add('footer-tagline');
      column.append(node);
    }
  }
  return column;
}

/**
 * Builds the bottom bar (copyright row) from the last fragment section.
 * @param {Element} section fragment section
 * @returns {HTMLElement}
 */
function buildBottom(section) {
  const bottom = el('div', 'footer-bottom');
  [...section.children].forEach((child) => {
    if (child.tagName === 'P') child.classList.add('footer-tagline');
    bottom.append(child);
  });
  return bottom;
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const doc = await fetchFooterFragment();
  block.textContent = '';
  if (!doc) return;

  const sections = [...doc.body.children].filter((node) => node.tagName === 'DIV');
  const container = el('div', 'footer-container');
  const top = el('div', 'footer-top');
  const bottomSection = sections.length > 1 ? sections.pop() : null;

  sections.forEach((section) => {
    splitByHeadings(section).forEach((group) => top.append(buildColumn(group)));
  });
  container.append(top);
  if (bottomSection) container.append(buildBottom(bottomSection));

  block.append(container);
}
