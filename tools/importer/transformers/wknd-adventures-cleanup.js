/* eslint-disable */
/* global WebImporter */
// Site: https://wknd-adventures.com (content root: main#main-content)

/**
 * WKND Adventures cleanup transformer.
 *
 * beforeTransform: ONLY replays catalog-derived removals (per-page pageCleanup from
 * page-templates.json, then catalog cleanup.rules[] outside main). Those selectors
 * were captured with the site chrome in place, so chrome must still exist here.
 *
 * afterTransform: removes site chrome (skip link, navbar/nav, footer, consent UI),
 * non-authorable elements and tracking attributes. HTML comments are kept.
 */

// Mirrors migration-work/catalog-template.json cleanup.rules[] (currently empty).
// Each entry: a selector string or { selector: string }.
const CATALOG_CLEANUP_RULES = [];

// Same normalisation used to match pageInstances keys (full source URLs).
function normalizeUrl(url) {
  if (!url) return '';
  try {
    const u = new URL(url, 'https://wknd-adventures.com/');
    let path = u.pathname.replace(/\/index\.html?$/i, '/');
    if (path.length > 1) path = path.replace(/\/+$/, '');
    return `${u.host.toLowerCase().replace(/^www\./, '')}${path}`;
  } catch (e) {
    return String(url).split(/[?#]/)[0].replace(/\/+$/, '');
  }
}

function currentPageUrl(payload, document) {
  const p = (payload && payload.params) || {};
  return p.originalURL || p.url || (payload && payload.url)
    || (document && document.documentURI) || '';
}

function selectorOf(entry) {
  if (!entry) return null;
  if (typeof entry === 'string') return entry;
  return entry.selector || entry.css || null;
}

// pageCleanup may be { [url]: [selectors] } or [{ url, selectors|rules|selector }].
function pageCleanupFor(pageCleanup, url) {
  if (!pageCleanup) return [];
  const target = normalizeUrl(url);
  if (Array.isArray(pageCleanup)) {
    const out = [];
    pageCleanup.forEach((entry) => {
      if (!entry || typeof entry !== 'object') return;
      const entryUrl = entry.url || entry.page || entry.pageUrl;
      if (!entryUrl || normalizeUrl(entryUrl) !== target) return;
      const list = entry.selectors || entry.rules || (entry.selector ? [entry.selector] : []);
      out.push(...list);
    });
    return out;
  }
  if (typeof pageCleanup === 'object') {
    const key = Object.keys(pageCleanup).find((k) => normalizeUrl(k) === target);
    const list = key ? pageCleanup[key] : null;
    return Array.isArray(list) ? list : [];
  }
  return [];
}

function safeQueryAll(root, selector) {
  try {
    return [...root.querySelectorAll(selector)];
  } catch (e) {
    return [];
  }
}

export default function transform(hookName, element, payload) {
  const document = (payload && payload.document) || element.ownerDocument || element;
  const root = element;

  if (hookName === 'beforeTransform') {
    const template = (payload && payload.template) || {};

    // 1. Replay per-page cleanup in order: remove only an unambiguous single match.
    const pageSelectors = pageCleanupFor(template.pageCleanup, currentPageUrl(payload, document));
    pageSelectors.forEach((entry) => {
      const sel = selectorOf(entry);
      if (!sel) return;
      const matches = safeQueryAll(root, sel);
      if (matches.length === 1) matches[0].remove();
    });

    // 2. Catalog cleanup rules, applied only outside main.
    CATALOG_CLEANUP_RULES.forEach((entry) => {
      const sel = selectorOf(entry);
      if (!sel) return;
      safeQueryAll(root, sel).forEach((el) => {
        if (!el.closest('main')) el.remove();
      });
    });

    // 3. Make image URLs absolute. The source uses document-relative paths without a leading
    // slash (src="images/..."), which the importer's image URL rule drops. Nothing is removed here.
    const base = currentPageUrl(payload, document);
    if (base) {
      safeQueryAll(root, 'img[src]').forEach((img) => {
        const src = img.getAttribute('src');
        if (!src || /^(https?:|data:)/i.test(src)) return;
        try { img.setAttribute('src', new URL(src, base).href); } catch (e) { /* keep as is */ }
      });

      // 4. Same-site links become root-relative Edge Delivery paths without .html
      // (adventures.html, ../field-notes.html, /blog/x.html -> /adventures, /field-notes, /blog/x).
      const SITE_HOSTS = ['wknd-adventures.com', 'www.wknd-adventures.com', 'wkndadventures.com', 'www.wkndadventures.com'];
      safeQueryAll(root, 'a[href]').forEach((a) => {
        const href = a.getAttribute('href');
        if (!href || /^(#|mailto:|tel:|javascript:)/i.test(href)) return;
        let u;
        try { u = new URL(href, base); } catch (e) { return; }
        if (!SITE_HOSTS.includes(u.hostname.toLowerCase())) return;
        let p = u.pathname.replace(/\/index\.html?$/i, '/').replace(/\.html?$/i, '');
        if (p.length > 1) p = p.replace(/\/+$/, '');
        a.setAttribute('href', `${p || '/'}${u.search}${u.hash}`);
      });
    }

    // 5a. Figure captions: mark them with <em> so they stay recognisable as captions once the
    // importer flattens <figure>/<figcaption> into paragraphs.
    safeQueryAll(root, '#main-content figure figcaption').forEach((cap) => {
      const text = cap.textContent.trim();
      if (!text || cap.querySelector('em, i')) return;
      const em = document.createElement('em');
      em.textContent = text;
      cap.replaceChildren(em);
    });

    // 5. Buttons in default content: Edge Delivery makes a button from a paragraph holding one link,
    // primary when wrapped in <strong>, secondary when wrapped in <em>. Split each button group into
    // one paragraph per button. Hero and featured-article buttons are left to their parsers.
    safeQueryAll(root, '#main-content .button-group').forEach((group) => {
      if (group.closest('.hero-section, .featured-article')) return;
      const paragraphs = [...group.querySelectorAll('a[href]')].map((a) => {
        const p = document.createElement('p');
        const cls = a.className || '';
        let wrap = null;
        if (/button--ghost/.test(cls)) wrap = document.createElement('em');
        else if (/(^|\s)accent-button(\s|$)/.test(cls)) { wrap = document.createElement('strong'); wrap.append(document.createElement('em')); } // accent: <strong><em>
    else if (/(^|\s)button(\s|$)/.test(cls)) wrap = document.createElement('strong');
        const link = document.createElement('a');
        link.setAttribute('href', a.getAttribute('href'));
        link.textContent = a.textContent.trim();
        if (wrap) { (wrap.querySelector('em') || wrap).append(link); p.append(wrap); } else p.append(link);
        return p;
      });
      if (paragraphs.length) group.replaceWith(...paragraphs);
    });
  }

  if (hookName === 'afterTransform') {
    // Site chrome (all outside main#main-content on the source site).
    WebImporter.DOMUtils.remove(root, [
      'a.skip-link',
      '.navbar',
      'header',
      'nav.nav-menu',
      'footer',
      '.footer',
      '[class*="cookie"]',
      '[id*="cookie"]',
      '[class*="consent"]',
      '[id*="onetrust"]',
      'dialog',
      '[role="dialog"]',
    ]);

    // Non-authorable elements.
    WebImporter.DOMUtils.remove(root, [
      'script',
      'style',
      'noscript',
      'link',
      'iframe',
      'svg',
      '.overlay',
      '.team-profile-spacer',
    ]);

    // Tracking / inline-state attributes.
    safeQueryAll(root, '*').forEach((el) => {
      [...el.attributes].forEach(({ name }) => {
        if (name === 'style' || name === 'onclick' || name.startsWith('data-track')
          || name.startsWith('data-analytics') || name.startsWith('data-gtm')) {
          el.removeAttribute(name);
        }
      });
    });
  }
}
