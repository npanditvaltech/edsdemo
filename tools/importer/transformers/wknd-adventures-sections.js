/* eslint-disable */
/* global WebImporter */
// Site: https://wknd-adventures.com (sections are direct children of main#main-content)

/**
 * WKND Adventures section transformer.
 *
 * template.sections[] has one entry per section TYPE. Every element matched by an
 * entry's selector is a section occurrence. Occurrences are collected in document
 * order (top-level only, first matching entry wins), an <hr> is inserted between
 * consecutive sections in beforeTransform (while parser targets still exist), and
 * a Section Metadata block is added for styled sections in afterTransform.
 */

const MARKER = 'data-excat-section-id';
const FIRST_MARKER = 'data-excat-section-first';
const STYLE_MARKER = 'data-excat-section-style';

function matchAll(root, selectors) {
  const out = [];
  (selectors || []).forEach((sel) => {
    try {
      root.querySelectorAll(sel).forEach((el) => out.push(el));
    } catch (e) { /* invalid selector: skip */ }
  });
  return out;
}

function collectOccurrences(root, sections) {
  const owner = new Map();
  sections.forEach((section) => {
    const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
    matchAll(root, selectors).forEach((el) => {
      if (!owner.has(el)) owner.set(el, section);
    });
  });
  const elements = [...owner.keys()]
    // keep top-level occurrences only
    .filter((el) => ![...owner.keys()].some((other) => other !== el && other.contains(el)))
    .sort((a, b) => (a.compareDocumentPosition(b) & 4 ? -1 : 1));
  return elements.map((el) => ({ el, section: owner.get(el) }));
}

export default function transform(hookName, element, payload) {
  const template = (payload && payload.template) || {};
  const sections = template.sections || [];
  if (sections.length < 2) return;
  const document = (payload && payload.document) || element.ownerDocument;

  if (hookName === 'beforeTransform') {
    const occurrences = collectOccurrences(element, sections);
    for (let i = occurrences.length - 1; i >= 0; i -= 1) {
      const { el, section } = occurrences[i];
      // Per-occurrence style: the section type's style, plus "narrow" when the source section
      // uses the narrow 768px content column (.container--narrow).
      const styles = section.style ? [section.style] : [];
      if (el.querySelector(':scope > .container--narrow')) styles.push('narrow');
      // "centered" when the source centres the section's content (.container.utility-text-align-center).
      if (el.querySelector(':scope > .utility-text-align-center')) styles.push('centered');
      const style = styles.join(', ');
      const styled = !!style;
      if (i > 0 || styled) {
        const hr = document.createElement('hr');
        if (styled) {
          hr.setAttribute(MARKER, section.id);
          hr.setAttribute(STYLE_MARKER, style);
        }
        if (i === 0) hr.setAttribute(FIRST_MARKER, '');
        el.before(hr);
      }
    }
  }

  if (hookName === 'afterTransform') {
    const byId = new Map(sections.map((s) => [s.id, s]));
    const markers = [...element.querySelectorAll(`hr[${MARKER}]`)];
    for (let i = markers.length - 1; i >= 0; i -= 1) {
      const hr = markers[i];
      const section = byId.get(hr.getAttribute(MARKER));
      const style = hr.getAttribute(STYLE_MARKER) || (section && section.style);
      if (section && style) {
        // Section ends at the next <hr> sibling, or at the end of the parent.
        let next = hr.nextElementSibling;
        while (next && next.tagName !== 'HR') next = next.nextElementSibling;
        const meta = WebImporter.Blocks.createBlock(document, {
          name: 'Section Metadata',
          cells: { style },
        });
        if (next) next.before(meta);
        else hr.parentElement.append(meta);
      }
      if (hr.hasAttribute(FIRST_MARKER)) hr.remove();
      else { hr.removeAttribute(MARKER); hr.removeAttribute(STYLE_MARKER); }
    }
    element.querySelectorAll(`hr[${FIRST_MARKER}]`).forEach((hr) => hr.remove());
  }
}
