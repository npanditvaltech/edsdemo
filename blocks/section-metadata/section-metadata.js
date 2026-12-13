/*
 * Section Metadata
 * Applies a section's metadata (style classes and data attributes) to the section and removes
 * the table. Edge Delivery applies section metadata server side, so this block only runs where
 * that hasn't happened yet (for example, the local content preview).
 */

import { readBlockConfig, toClassName } from '../../scripts/aem.js';

export default function decorate(block) {
  const section = block.closest('.section');
  if (section) {
    const config = readBlockConfig(block);
    Object.entries(config).forEach(([key, value]) => {
      if (key === 'style') {
        String(value)
          .split(',')
          .map((style) => toClassName(style.trim()))
          .filter(Boolean)
          .forEach((style) => section.classList.add(style));
      } else {
        section.dataset[toClassName(key).replace(/-([a-z])/g, (g) => g[1].toUpperCase())] = value;
      }
    });
  }
  const wrapper = block.parentElement;
  block.remove();
  if (wrapper && !wrapper.children.length) wrapper.remove();
  if (section) section.classList.remove('section-metadata-container');
}
