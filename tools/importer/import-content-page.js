/* eslint-disable */
/* global WebImporter */

import heroPageParser from './parsers/hero-page.js';
import heroArticleParser from './parsers/hero-article.js';
import columnsFeaturedParser from './parsers/columns-featured.js';
import tabsActivityParser from './parsers/tabs-activity.js';
import cardsStoryParser from './parsers/cards-story.js';
import cardsTextParser from './parsers/cards-text.js';
import columnsHeaderParser from './parsers/columns-header.js';
import accordionFaqParser from './parsers/accordion-faq.js';
import columnsStepsParser from './parsers/columns-steps.js';
import columnsSidebarParser from './parsers/columns-sidebar.js';
import cleanupTransformer from './transformers/wknd-adventures-cleanup.js';
import sectionsTransformer from './transformers/wknd-adventures-sections.js';

const PAGE_TEMPLATE = {
  "name": "content-page",
  "urls": [
    "https://wknd-adventures.com/",
    "https://wknd-adventures.com/about.html",
    "https://wknd-adventures.com/adventures.html",
    "https://wknd-adventures.com/basecamp.html",
    "https://wknd-adventures.com/blog/alpine-cycling.html",
    "https://wknd-adventures.com/blog/desert-survival-guide.html",
    "https://wknd-adventures.com/blog/kayaking-norway.html",
    "https://wknd-adventures.com/blog/mountain-photography.html",
    "https://wknd-adventures.com/blog/patagonia-trek.html",
    "https://wknd-adventures.com/blog/surfing-costa-rica.html",
    "https://wknd-adventures.com/blog/ultralight-backpacking.html",
    "https://wknd-adventures.com/blog/wild-swimming-guide.html",
    "https://wknd-adventures.com/blog/winter-mountaineering.html",
    "https://wknd-adventures.com/blog/yosemite-rock-climbing.html",
    "https://wknd-adventures.com/community.html",
    "https://wknd-adventures.com/destinations.html",
    "https://wknd-adventures.com/expeditions.html",
    "https://wknd-adventures.com/faq.html",
    "https://wknd-adventures.com/field-notes.html",
    "https://wknd-adventures.com/gear.html",
    "https://wknd-adventures.com/sustainability.html"
  ],
  "description": "Full-width page with a hero (page or article variant) at the top, followed by stacked sections of cards, columns, tabs or accordion blocks and default text",
  "blocks": [
    {
      "name": "hero-page",
      "instances": [
        "section.hero-section.hero-section--full"
      ],
      "pageInstances": {
        "https://wknd-adventures.com/about.html": [
          "#main-content > section.hero-section.hero-section--full"
        ],
        "https://wknd-adventures.com/adventures.html": [
          "#main-content > section.hero-section.hero-section--full"
        ],
        "https://wknd-adventures.com/community.html": [
          "#main-content > section.hero-section.hero-section--full"
        ],
        "https://wknd-adventures.com/field-notes.html": [
          "#main-content > section.hero-section.hero-section--full"
        ],
        "https://wknd-adventures.com/gear.html": [
          "#main-content > section.hero-section.hero-section--full"
        ],
        "https://wknd-adventures.com/sustainability.html": [
          "#main-content > section.hero-section.hero-section--full"
        ]
      }
    },
    {
      "name": "hero-article",
      "instances": [
        "section.hero-section:not(.hero-section--full)"
      ],
      "pageInstances": {
        "https://wknd-adventures.com/blog/alpine-cycling.html": [
          "#main-content > section.hero-section > div.hero-bg"
        ],
        "https://wknd-adventures.com/blog/desert-survival-guide.html": [
          "#main-content > section.hero-section > div.hero-bg"
        ],
        "https://wknd-adventures.com/blog/kayaking-norway.html": [
          "#main-content > section.hero-section > div.hero-bg"
        ],
        "https://wknd-adventures.com/blog/mountain-photography.html": [
          "#main-content > section.hero-section > div.hero-bg"
        ],
        "https://wknd-adventures.com/blog/patagonia-trek.html": [
          "#main-content > section.hero-section > div.hero-bg"
        ],
        "https://wknd-adventures.com/blog/surfing-costa-rica.html": [
          "#main-content > section.hero-section > div.hero-bg"
        ],
        "https://wknd-adventures.com/blog/ultralight-backpacking.html": [
          "#main-content > section.hero-section > div.hero-bg"
        ],
        "https://wknd-adventures.com/blog/wild-swimming-guide.html": [
          "#main-content > section.hero-section > div.hero-bg"
        ],
        "https://wknd-adventures.com/blog/winter-mountaineering.html": [
          "#main-content > section.hero-section > div.hero-bg"
        ],
        "https://wknd-adventures.com/blog/yosemite-rock-climbing.html": [
          "#main-content > section.hero-section > div.hero-bg"
        ]
      }
    },
    {
      "name": "columns-featured",
      "instances": [
        ".featured-article"
      ],
      "pageInstances": {
        "https://wknd-adventures.com/": [
          "#main-content > section:nth-child(2)"
        ],
        "https://wknd-adventures.com/adventures.html": [
          "#main-content > section:nth-child(3)"
        ],
        "https://wknd-adventures.com/community.html": [
          "#main-content > section:nth-child(3)",
          "#main-content > section:nth-child(6)"
        ],
        "https://wknd-adventures.com/destinations.html": [
          "#main-content > section:nth-child(3)"
        ],
        "https://wknd-adventures.com/field-notes.html": [
          "#main-content > section.section.secondary-section"
        ],
        "https://wknd-adventures.com/gear.html": [
          "#main-content > section:nth-child(3)"
        ],
        "https://wknd-adventures.com/sustainability.html": [
          "#main-content > section.section.secondary-section"
        ]
      }
    },
    {
      "name": "tabs-activity",
      "instances": [
        ".tab-menu"
      ],
      "pageInstances": {
        "https://wknd-adventures.com/": [
          "#main-content > section:nth-child(3) > div > div.tab-container.tab-container--wide > div.tab-menu"
        ],
        "https://wknd-adventures.com/about.html": [
          "#main-content > section:nth-child(5) > div > div.tab-menu"
        ],
        "https://wknd-adventures.com/adventures.html": [
          "#main-content > section:nth-child(4) > div > div.tab-container.tab-container--wide > div.tab-menu"
        ],
        "https://wknd-adventures.com/basecamp.html": [
          "#main-content > section:nth-child(3) > div > div.tab-container.tab-container--wide > div.tab-menu"
        ],
        "https://wknd-adventures.com/expeditions.html": [
          "#main-content > section:nth-child(6) > div > div.tab-container.tab-container--wide > div.tab-menu"
        ],
        "https://wknd-adventures.com/gear.html": [
          "#main-content > section:nth-child(4) > div > div.tab-container.tab-container--wide > div.tab-menu"
        ]
      }
    },
    {
      "name": "cards-story",
      "instances": [
        ".container > .grid-layout:has(> a.article-card)",
        ".container > .grid-layout.grid-layout--2col"
      ],
      "pageInstances": {
        "https://wknd-adventures.com/about.html": [
          "#main-content > section:nth-child(8) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
        ],
        "https://wknd-adventures.com/adventures.html": [
          "#main-content > section:nth-child(6) > div > div.grid-layout.desktop-3-column.grid-gap-lg",
          "#main-content > section:nth-child(7) > div:nth-child(2)"
        ],
        "https://wknd-adventures.com/blog/alpine-cycling.html": [
          "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
        ],
        "https://wknd-adventures.com/blog/desert-survival-guide.html": [
          "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
        ],
        "https://wknd-adventures.com/blog/kayaking-norway.html": [
          "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
        ],
        "https://wknd-adventures.com/blog/mountain-photography.html": [
          "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
        ],
        "https://wknd-adventures.com/blog/patagonia-trek.html": [
          "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
        ],
        "https://wknd-adventures.com/blog/surfing-costa-rica.html": [
          "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
        ],
        "https://wknd-adventures.com/blog/ultralight-backpacking.html": [
          "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
        ],
        "https://wknd-adventures.com/blog/wild-swimming-guide.html": [
          "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
        ],
        "https://wknd-adventures.com/blog/winter-mountaineering.html": [
          "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
        ],
        "https://wknd-adventures.com/blog/yosemite-rock-climbing.html": [
          "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
        ],
        "https://wknd-adventures.com/community.html": [
          "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
        ],
        "https://wknd-adventures.com/destinations.html": [
          "#main-content > section:nth-child(4) > div > div.grid-layout.desktop-3-column.grid-gap-lg",
          "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
        ],
        "https://wknd-adventures.com/expeditions.html": [
          "#main-content > section:nth-child(3) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
        ],
        "https://wknd-adventures.com/faq.html": [
          "#main-content > section:nth-child(8) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
        ],
        "https://wknd-adventures.com/field-notes.html": [
          "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
        ],
        "https://wknd-adventures.com/sustainability.html": [
          "#main-content > section:nth-child(6) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
        ]
      }
    },
    {
      "name": "cards-text",
      "instances": [
        ".container > .grid-layout:has(> .card.card-body)"
      ],
      "pageInstances": {
        "https://wknd-adventures.com/about.html": [
          "#main-content > section:nth-child(4) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
        ],
        "https://wknd-adventures.com/destinations.html": [
          "#main-content > section:nth-child(9) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
        ],
        "https://wknd-adventures.com/gear.html": [
          "#main-content > section.section.inverse-section > div > div.grid-layout.desktop-3-column.grid-gap-lg"
        ],
        "https://wknd-adventures.com/sustainability.html": [
          "#main-content > section.section.inverse-section > div > div.grid-layout.desktop-3-column.grid-gap-lg"
        ]
      }
    },
    {
      "name": "columns-header",
      "instances": [
        ".ticker-strip",
        ".grid-layout.tablet-1-column",
        ".grid-layout.grid-images"
      ],
      "pageInstances": {
        "https://wknd-adventures.com/": [
          "#main-content > div",
          "#main-content > section:nth-child(8) > div > div.grid-layout.desktop-3-column.grid-images.grid-gap-lg"
        ],
        "https://wknd-adventures.com/about.html": [
          "#main-content > section:nth-child(3)"
        ],
        "https://wknd-adventures.com/basecamp.html": [
          "#main-content > div"
        ],
        "https://wknd-adventures.com/blog/alpine-cycling.html": [
          "#main-content > section.section.inverse-section > div > div.grid-layout.desktop-3-column.grid-images.grid-gap-lg"
        ],
        "https://wknd-adventures.com/blog/desert-survival-guide.html": [
          "#main-content > section.section.inverse-section > div > div.grid-layout.desktop-3-column.grid-images.grid-gap-lg"
        ],
        "https://wknd-adventures.com/blog/kayaking-norway.html": [
          "#main-content > section.section.inverse-section > div > div.grid-layout.desktop-3-column.grid-images.grid-gap-lg"
        ],
        "https://wknd-adventures.com/blog/mountain-photography.html": [
          "#main-content > section.section.inverse-section > div > div.grid-layout.desktop-3-column.grid-images.grid-gap-lg"
        ],
        "https://wknd-adventures.com/blog/patagonia-trek.html": [
          "#main-content > section.section.inverse-section > div > div.grid-layout.desktop-3-column.grid-images.grid-gap-lg"
        ],
        "https://wknd-adventures.com/blog/surfing-costa-rica.html": [
          "#main-content > section.section.inverse-section > div > div.grid-layout.desktop-3-column.grid-images.grid-gap-lg"
        ],
        "https://wknd-adventures.com/blog/ultralight-backpacking.html": [
          "#main-content > section.section.inverse-section > div > div.grid-layout.desktop-3-column.grid-images.grid-gap-lg"
        ],
        "https://wknd-adventures.com/blog/wild-swimming-guide.html": [
          "#main-content > section.section.inverse-section > div > div.grid-layout.desktop-3-column.grid-images.grid-gap-lg"
        ],
        "https://wknd-adventures.com/blog/winter-mountaineering.html": [
          "#main-content > section.section.inverse-section > div > div.grid-layout.desktop-3-column.grid-images.grid-gap-lg"
        ],
        "https://wknd-adventures.com/blog/yosemite-rock-climbing.html": [
          "#main-content > section.section.inverse-section > div > div.grid-layout.desktop-3-column.grid-images.grid-gap-lg"
        ]
      }
    },
    {
      "name": "accordion-faq",
      "instances": [
        ".faq-list"
      ],
      "pageInstances": {
        "https://wknd-adventures.com/": [
          "#main-content > section:nth-child(6) > div > div.faq-list"
        ],
        "https://wknd-adventures.com/basecamp.html": [
          "#main-content > section:nth-child(4) > div > div.faq-list"
        ],
        "https://wknd-adventures.com/community.html": [
          "#main-content > section:nth-child(8) > div > div.faq-list"
        ],
        "https://wknd-adventures.com/faq.html": [
          "#planning > div > div.faq-list",
          "#stories > div > div.faq-list",
          "#main-content > section:nth-child(5) > div > div.faq-list",
          "#main-content > section:nth-child(6) > div > div.faq-list",
          "#main-content > section:nth-child(7) > div > div.faq-list"
        ]
      }
    },
    {
      "name": "columns-steps",
      "instances": [
        ".editorial-index"
      ]
    },
    {
      "name": "columns-sidebar",
      "instances": [
        ".grid-layout.grid-align-center"
      ],
      "pageInstances": {
        "https://wknd-adventures.com/blog/alpine-cycling.html": [
          "#main-content > section.section.secondary-section"
        ],
        "https://wknd-adventures.com/blog/desert-survival-guide.html": [
          "#main-content > section.section.secondary-section"
        ],
        "https://wknd-adventures.com/blog/kayaking-norway.html": [
          "#main-content > section.section.secondary-section"
        ],
        "https://wknd-adventures.com/blog/mountain-photography.html": [
          "#main-content > section.section.secondary-section"
        ],
        "https://wknd-adventures.com/blog/patagonia-trek.html": [
          "#main-content > section.section.secondary-section"
        ],
        "https://wknd-adventures.com/blog/surfing-costa-rica.html": [
          "#main-content > section.section.secondary-section"
        ],
        "https://wknd-adventures.com/blog/ultralight-backpacking.html": [
          "#main-content > section.section.secondary-section"
        ],
        "https://wknd-adventures.com/blog/wild-swimming-guide.html": [
          "#main-content > section.section.secondary-section"
        ],
        "https://wknd-adventures.com/blog/winter-mountaineering.html": [
          "#main-content > section.section.secondary-section"
        ],
        "https://wknd-adventures.com/blog/yosemite-rock-climbing.html": [
          "#main-content > section.section.secondary-section"
        ]
      }
    }
  ],
  "sections": [
    {
      "id": "hero",
      "name": "hero",
      "selector": [
        "section.hero-section"
      ],
      "style": null,
      "blocks": [
        "hero-page",
        "hero-article"
      ],
      "defaultContent": []
    },
    {
      "id": "ticker",
      "name": "ticker",
      "selector": [
        "div.ticker-strip"
      ],
      "style": null,
      "blocks": [
        "columns-header"
      ],
      "defaultContent": []
    },
    {
      "id": "warm-beige-section",
      "name": "warm beige section",
      "selector": [
        "section.section.secondary-section"
      ],
      "style": "warm-beige",
      "blocks": [
        "columns-featured",
        "columns-steps",
        "columns-sidebar",
        "cards-story",
        "cards-text",
        "accordion-faq",
        "columns-header"
      ],
      "defaultContent": [
        ".section-heading",
        ".button-group",
        ".container > h2",
        ".container > p",
        ".container > figure",
        ".blog-content",
        ".utility-margin-top-lg"
      ]
    },
    {
      "id": "dark-section",
      "name": "dark section",
      "selector": [
        "section.section.inverse-section"
      ],
      "style": "dark",
      "blocks": [
        "cards-text",
        "cards-story",
        "columns-header",
        "columns-steps",
        "accordion-faq"
      ],
      "defaultContent": [
        ".section-heading",
        ".button-group",
        ".container > h2",
        ".container > p",
        ".container > figure",
        ".blog-content",
        ".utility-margin-top-lg"
      ]
    },
    {
      "id": "orange-section",
      "name": "orange call-to-action section",
      "selector": [
        "section.section.accent-section"
      ],
      "style": "orange",
      "blocks": [],
      "defaultContent": [
        ".section-heading",
        ".button-group",
        ".container > h2",
        ".container > p",
        ".container > figure",
        ".blog-content",
        ".utility-margin-top-lg"
      ]
    },
    {
      "id": "article-body",
      "name": "article body",
      "selector": [
        "section.section.blog-article-section"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        ".blog-content"
      ]
    },
    {
      "id": "content-section",
      "name": "content section",
      "selector": [
        "section.section:not(.secondary-section):not(.inverse-section):not(.accent-section):not(.blog-article-section)"
      ],
      "style": null,
      "blocks": [
        "tabs-activity",
        "cards-story",
        "cards-text",
        "columns-featured",
        "columns-header",
        "accordion-faq",
        "columns-steps"
      ],
      "defaultContent": [
        ".section-heading",
        ".button-group",
        ".container > h2",
        ".container > p",
        ".container > figure",
        ".blog-content",
        ".utility-margin-top-lg"
      ]
    }
  ]
};

const parsers = {
  'hero-page': heroPageParser,
  'hero-article': heroArticleParser,
  'columns-featured': columnsFeaturedParser,
  'tabs-activity': tabsActivityParser,
  'cards-story': cardsStoryParser,
  'cards-text': cardsTextParser,
  'columns-header': columnsHeaderParser,
  'accordion-faq': accordionFaqParser,
  'columns-steps': columnsStepsParser,
  'columns-sidebar': columnsSidebarParser,
};
// Late transformers change the DOM (section <hr> markers, shared fragments), so their beforeTransform
// runs after block discovery.
const sectionTransformers = [sectionsTransformer];
const fragmentTransformers = [];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
// Page corrections ({sitename}-page-corrections.js, when it exists) run last.
const correctionTransformers = [];
const transformers = [cleanupTransformer, ...lateTransformers, ...correctionTransformers];
const earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
// Catalog selectors (pageInstances, pageCleanup) count the <script> and <hr> elements the importer
// removes before transform, so a catalog template finds its targets in preprocess.
const CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));

function executeTransformers(hookName, element, payload, list = transformers) {
  const enhancedPayload = { ...payload, template: payload.params?.targets?.template || PAGE_TEMPLATE };
  list.forEach((fn) => {
    try { fn(hookName, element, enhancedPayload); }
    catch (e) { console.error(`Transformer failed at ${hookName}:`, e); }
  });
}

function findBlocksOnPage(document, template, url) {
  const pageBlocks = [];
  const pageKey = (u) => {
    try { const { origin, pathname } = new URL(u); return `${origin}${pathname.replace(/\/$/, '')}`; }
    catch { return u; }
  };
  const key = pageKey(url);
  const claim = (blockDef, selector) => {
    let matches = [];
    try { matches = document.querySelectorAll(selector); } catch { return; }
    matches.forEach((element) => {
      if (pageBlocks.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
      pageBlocks.push({ name: blockDef.name, selector, element });
    });
  };
  template.blocks.forEach((blockDef) => {
    const entry = Object.entries(blockDef.pageInstances || {}).find(([u]) => pageKey(u) === key);
    (entry ? entry[1] : []).forEach((selector) => claim(blockDef, selector));
  });
  template.blocks.forEach((blockDef) => (blockDef.instances || []).forEach((selector) => claim(blockDef, selector)));
  return pageBlocks;
}

// Runs the early transformers, then marks each block and section target with an attribute: the
// importer re-creates the body before transform, so only attributes survive, not element references.
// Sections are one entry per section TYPE on this site, so every element a section selector matches
// is marked (first entry wins), and the sections transformer styles each occurrence.
function markPageTargets(payload) {
  const { document, params } = payload;
  executeTransformers('beforeTransform', document.body, payload, earlyTransformers);
  const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
    element.setAttribute('data-excat-block', String(i));
    return { name, selector };
  });
  const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
    const targets = [];
    (section.selector || []).forEach((s) => {
      try { document.querySelectorAll(s).forEach((el) => { if (!el.hasAttribute('data-excat-section')) targets.push(el); }); } catch { /* invalid selector */ }
    });
    if (!targets.length) return section;
    targets.forEach((el) => el.setAttribute('data-excat-section', String(i)));
    return { ...section, selector: [`[data-excat-section="${i}"]`] };
  });
  params.targets = { blocks, template: { ...PAGE_TEMPLATE, sections } };
}

export default {
  preprocess: (payload) => {
    if (CATALOG) markPageTargets(payload);
  },
  transform: (payload) => {
    const { document, url, params } = payload;
    const main = document.body;
    params.fragments = [];

    if (!params.targets) markPageTargets(payload);
    const pageBlocks = params.targets.blocks
      .map((block, i) => ({ ...block, element: document.querySelector(`[data-excat-block="${i}"]`) }))
      .filter((block) => block.element);
    executeTransformers('beforeTransform', main, { ...payload, pageBlocks }, lateTransformers);

    pageBlocks.forEach((block) => {
      if (!main.contains(block.element)) return;
      const parser = parsers[block.name];
      if (!parser) return;
      try { parser(block.element, { document, url, params }); }
      catch (e) { console.error(`Failed to parse ${block.name} (${block.selector}):`, e); }
    });

    executeTransformers('afterTransform', main, payload);

    main.appendChild(document.createElement('hr'));
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // A fragment's nodes left main before afterTransform: finalize it the same way, without the
    // page-only section breaks and metadata.
    params.fragments.forEach(({ element }) => {
      executeTransformers('afterTransform', element, payload, earlyTransformers);
      WebImporter.rules.transformBackgroundImages(element, document);
      WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
    });

    const rawPath = new URL(params.originalURL).pathname
      .replace(/\/$/, '')
      .replace(/\.html?$/, '');
    const path = WebImporter.FileUtils.sanitizePath(rawPath === '' ? '/index' : rawPath);

    return [{
      element: main,
      path,
      report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) },
    }, ...params.fragments];
  },
};
