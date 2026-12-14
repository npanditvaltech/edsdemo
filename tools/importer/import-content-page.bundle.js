/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-content-page.js
  var import_content_page_exports = {};
  __export(import_content_page_exports, {
    default: () => import_content_page_default
  });

  // tools/importer/parsers/hero-page.js
  function findRoot(element, selector) {
    if (element.matches && element.matches(selector)) return element;
    return element.querySelector(selector) || element.closest(selector) || element;
  }
  function parse(element, { document }) {
    const root = findRoot(element, "section.hero-section--full");
    const cells = [];
    const img = root.querySelector(".hero-bg img, :scope > img, picture img");
    if (img) {
      const picture = img.closest("picture") || img;
      cells.push([picture]);
    }
    const inner = root.querySelector(".hero-content-inner, .hero-content") || root;
    const content = [];
    const tag = inner.querySelector(".tag");
    if (tag && tag.textContent.trim()) {
      const p = document.createElement("p");
      p.textContent = tag.textContent.trim();
      content.push(p);
    }
    const heading = inner.querySelector("h1, h2");
    if (heading) content.push(heading);
    inner.querySelectorAll("p").forEach((p) => {
      if (p === tag || p.classList.contains("tag")) return;
      if (!p.textContent.trim()) return;
      if (p.closest(".button-group")) return;
      content.push(p);
    });
    inner.querySelectorAll(".button-group a[href], a.button[href]").forEach((a) => {
      if (content.some((n) => n.contains && n.contains(a))) return;
      const link = document.createElement("a");
      link.href = a.getAttribute("href");
      link.textContent = a.textContent.trim();
      const p = document.createElement("p");
      const cls = a.className || "";
      let wrap = null;
      if (/button--ghost/.test(cls)) wrap = document.createElement("em");
      else if (/(^|\s)accent-button(\s|$)/.test(cls)) {
        wrap = document.createElement("strong");
        wrap.append(document.createElement("em"));
      } else if (/(^|\s)button(\s|$)/.test(cls)) wrap = document.createElement("strong");
      if (wrap) {
        (wrap.querySelector("em") || wrap).append(link);
        p.append(wrap);
      } else p.append(link);
      content.push(p);
    });
    if (content.length) cells.push([content]);
    if (!cells.length) cells.push([""]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-page", cells });
    root.replaceWith(block);
  }

  // tools/importer/parsers/hero-article.js
  function findRoot2(element) {
    const sel = "section.hero-section:not(.hero-section--full)";
    if (element.matches && element.matches(sel)) return element;
    return element.closest(sel) || element.querySelector(sel) || element;
  }
  function parse2(element, { document }) {
    const root = findRoot2(element);
    const cells = [];
    const img = root.querySelector(".hero-bg img") || (element.matches("img") ? element : element.querySelector("img"));
    if (img) cells.push([img.closest("picture") || img]);
    const contentRoot = root.querySelector(".hero-content") || root;
    const content = [];
    const tag = contentRoot.querySelector(".tag");
    if (tag && tag.textContent.trim()) {
      const p = document.createElement("p");
      p.textContent = tag.textContent.trim();
      content.push(p);
    }
    const heading = contentRoot.querySelector("h1, h2");
    if (heading) content.push(heading);
    const byline = contentRoot.querySelector(".article-byline");
    if (byline) {
      const name = byline.querySelector(".article-byline-name");
      const meta = byline.querySelector(".article-byline-meta");
      [name, meta].forEach((el) => {
        if (el && el.textContent.trim()) {
          const p = document.createElement("p");
          p.textContent = el.textContent.trim();
          content.push(p);
        }
      });
    } else {
      contentRoot.querySelectorAll("p").forEach((p) => {
        if (p === tag || !p.textContent.trim()) return;
        content.push(p);
      });
    }
    if (content.length) cells.push([content]);
    if (!cells.length) cells.push([""]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-article", cells });
    if (root !== element && root.contains(element)) {
      root.replaceChildren(block);
    } else {
      root.replaceWith(block);
    }
  }

  // tools/importer/parsers/columns-featured.js
  function findRoot3(element, selector) {
    if (element.matches && element.matches(selector)) return element;
    return element.querySelector(selector) || element.closest(selector) || element;
  }
  function parse3(element, { document }) {
    const root = findRoot3(element, ".featured-article");
    const imageCell = [];
    const img = root.querySelector(".featured-article-image img") || root.querySelector("img");
    if (img) imageCell.push(img.closest("picture") || img);
    const imageWrap = img ? img.closest(".featured-article-image") || img : null;
    const candidates = [...root.children].filter((c) => c !== imageWrap && !(imageWrap && c.contains(imageWrap)));
    const body = candidates.find((c) => c.querySelector("h1, h2, h3, h4, p")) || candidates.find((c) => c.textContent.trim()) || root;
    const contentCell = [];
    const tag = body.querySelector(".tag");
    if (tag && tag.textContent.trim()) {
      const p = document.createElement("p");
      p.textContent = tag.textContent.trim();
      contentCell.push(p);
    }
    const heading = body.querySelector("h1, h2, h3, h4");
    if (heading) contentCell.push(heading);
    body.querySelectorAll("p").forEach((p) => {
      if (p === tag || !p.textContent.trim() || p.closest(".featured-article-footer")) return;
      contentCell.push(p);
    });
    body.querySelectorAll(".featured-article-footer a[href], a.button[href]").forEach((a) => {
      if (contentCell.some((n) => n.contains(a))) return;
      const link = document.createElement("a");
      link.href = a.getAttribute("href");
      link.textContent = a.textContent.trim();
      const p = document.createElement("p");
      const cls = a.className || "";
      let wrap = null;
      if (/button--ghost/.test(cls)) wrap = document.createElement("em");
      else if (/(^|\s)accent-button(\s|$)/.test(cls)) {
        wrap = document.createElement("strong");
        wrap.append(document.createElement("em"));
      } else if (/(^|\s)button(\s|$)/.test(cls)) wrap = document.createElement("strong");
      if (wrap) {
        (wrap.querySelector("em") || wrap).append(link);
        p.append(wrap);
      } else p.append(link);
      contentCell.push(p);
    });
    const cells = [[imageCell.length ? imageCell : "", contentCell.length ? contentCell : ""]];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-featured", cells });
    root.replaceWith(block);
  }

  // tools/importer/parsers/tabs-activity.js
  function textP(document, text, tagName = "p") {
    const el = document.createElement(tagName);
    el.textContent = text;
    return el;
  }
  function findPane(menu, id, document) {
    if (!id) return null;
    const scope = menu.closest(".tab-container") || menu.parentElement || document;
    let pane = null;
    try {
      pane = scope.querySelector(`#${CSS.escape(id)}`);
    } catch (e) {
      pane = [...scope.querySelectorAll("[id]")].find((el) => el.id === id) || null;
    }
    if (!pane) {
      pane = [...document.querySelectorAll("[id]")].find((el) => el.id === id) || null;
    }
    return pane;
  }
  function cardContent(card, document) {
    const out = [];
    const href = card.getAttribute("href") || (card.querySelector("a[href]") || {}).href;
    const img = card.querySelector("img");
    if (img) out.push(img.closest("picture") || img);
    card.querySelectorAll(".tag").forEach((t) => {
      if (t.textContent.trim()) out.push(textP(document, t.textContent.trim()));
    });
    const h = card.querySelector("h1, h2, h3, h4, h5, h6");
    if (h) {
      const heading = document.createElement(h.tagName.toLowerCase());
      if (href) {
        const a = document.createElement("a");
        a.href = href;
        a.textContent = h.textContent.trim();
        heading.append(a);
      } else {
        heading.textContent = h.textContent.trim();
      }
      out.push(heading);
    }
    card.querySelectorAll("p").forEach((p) => {
      if (!p.textContent.trim() || p.classList.contains("tag")) return;
      out.push(textP(document, p.textContent.trim()));
    });
    return out;
  }
  function profileContent(profile, document) {
    const out = [];
    const img = profile.querySelector(".profile-circle img, img");
    if (img) out.push(img.closest("picture") || img);
    const name = profile.querySelector(".profile-name");
    if (name && name.textContent.trim()) {
      const p = document.createElement("p");
      const strong = document.createElement("strong");
      strong.textContent = name.textContent.trim();
      p.append(strong);
      out.push(p);
    }
    profile.querySelectorAll("p").forEach((p) => {
      if (p === name || !p.textContent.trim()) return;
      out.push(p);
    });
    return out;
  }
  function paneContent(pane, document) {
    const cards = [...pane.querySelectorAll("a.article-card, .article-card")].filter((c) => !c.parentElement.closest(".article-card"));
    if (cards.length) return cards.flatMap((c) => cardContent(c, document));
    const profiles = [...pane.querySelectorAll(".team-profile-grid, .team-profile-row")].filter((p) => !p.parentElement.closest(".team-profile-grid, .team-profile-row"));
    if (profiles.length) return profiles.flatMap((p) => profileContent(p, document));
    const out = [];
    pane.querySelectorAll("img, h1, h2, h3, h4, h5, h6, p, ul, ol").forEach((el) => {
      if (out.some((o) => o.contains && o.contains(el))) return;
      if (el.tagName === "IMG") out.push(el.closest("picture") || el);
      else if (el.textContent.trim()) out.push(el);
    });
    return out;
  }
  function parse4(element, { document }) {
    const menu = element.matches && element.matches(".tab-menu") ? element : element.querySelector(".tab-menu") || element;
    const cells = [];
    const panes = [];
    menu.querySelectorAll('button, [role="tab"], a.tab-menu-link').forEach((btn) => {
      const label = btn.textContent.trim();
      if (!label) return;
      let id = btn.getAttribute("data-tab") || btn.getAttribute("aria-controls") || "";
      if (!id && btn.getAttribute("href") && btn.getAttribute("href").startsWith("#")) {
        id = btn.getAttribute("href").slice(1);
      }
      const pane = findPane(menu, id, document);
      const content = pane ? paneContent(pane, document) : [];
      if (pane) panes.push(pane);
      cells.push([label, content.length ? content : ""]);
    });
    if (!cells.length) cells.push(["", ""]);
    const block = WebImporter.Blocks.createBlock(document, { name: "tabs-activity", cells });
    const wrappers = /* @__PURE__ */ new Set();
    panes.forEach((pane) => {
      const parent = pane.parentElement;
      pane.remove();
      if (parent && parent !== menu.parentElement && !parent.classList.contains("tab-container") && !parent.classList.contains("container") && parent.tagName === "DIV") {
        wrappers.add(parent);
      }
    });
    wrappers.forEach((w) => {
      if (!w.textContent.trim() && !w.querySelector("img, picture")) w.remove();
    });
    menu.replaceWith(block);
  }

  // tools/importer/parsers/cards-story.js
  var ROOT_SEL = ".grid-layout--2col, .grid-layout:has(> a.article-card), .grid-layout:has(> .article-card), .grid-layout:has(> .card)";
  function findRoot4(element) {
    try {
      if (element.matches(ROOT_SEL)) return element;
      return element.querySelector(ROOT_SEL) || element;
    } catch (e) {
      if (element.classList.contains("grid-layout")) return element;
      return [...element.querySelectorAll(".grid-layout")].find((g) => [...g.children].some((c) => c.matches(".article-card, .card"))) || element;
    }
  }
  function textP2(document, text) {
    const p = document.createElement("p");
    p.textContent = text;
    return p;
  }
  function parse5(element, { document }) {
    const root = findRoot4(element);
    const cards = [...root.children].filter((c) => c.matches("a.article-card, .article-card, .card"));
    const cells = [];
    cards.forEach((card) => {
      const href = card.tagName === "A" ? card.getAttribute("href") : null;
      const img = card.querySelector("img");
      const imageCell = img ? [img.closest("picture") || img] : "";
      const body = [];
      const tag = card.querySelector(".tag");
      if (tag && tag.textContent.trim()) body.push(textP2(document, tag.textContent.trim()));
      const h = card.querySelector("h1, h2, h3, h4, h5, h6");
      if (h) {
        const heading = document.createElement(h.tagName.toLowerCase());
        if (href) {
          const a = document.createElement("a");
          a.href = href;
          a.textContent = h.textContent.trim();
          heading.append(a);
        } else {
          heading.textContent = h.textContent.trim();
        }
        body.push(heading);
      }
      card.querySelectorAll("p").forEach((p) => {
        if (p === tag || p.classList.contains("tag") || !p.textContent.trim()) return;
        if (p.closest(".tag")) return;
        body.push(textP2(document, p.textContent.trim()));
      });
      if (!href) {
        card.querySelectorAll("a[href]").forEach((a) => {
          if (!a.textContent.trim()) return;
          const link = document.createElement("a");
          link.href = a.getAttribute("href");
          link.textContent = a.textContent.trim();
          const p = document.createElement("p");
          p.append(link);
          body.push(p);
        });
      }
      cells.push([imageCell, body.length ? body : ""]);
    });
    if (!cells.length) cells.push(["", ""]);
    const light = root.classList.contains("grid-layout--2col") || !!root.closest("section.secondary-section");
    const name = light ? "cards-story (light)" : "cards-story";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    root.replaceWith(block);
  }

  // tools/importer/parsers/cards-text.js
  function findRoot5(element) {
    if (element.classList && element.classList.contains("grid-layout") && [...element.children].some((c) => c.matches(".card"))) return element;
    return [...element.querySelectorAll(".grid-layout")].find((g) => [...g.children].some((c) => c.matches(".card"))) || element;
  }
  function parse6(element, { document }) {
    const root = findRoot5(element);
    if (root.classList.contains("grid-layout--2col")) return;
    let cards = [...root.children].filter((c) => c.matches(".card.card-body, .card"));
    if (!cards.length) cards = [...root.querySelectorAll(".card-body")];
    const cells = [];
    cards.forEach((card) => {
      const content = [];
      card.querySelectorAll('h1, h2, h3, h4, h5, h6, p, ul, ol, a.button, a[class*="button"]').forEach((el) => {
        if (content.some((c) => c.contains(el))) return;
        if (!el.textContent.trim()) return;
        if (el.tagName === "A") {
          const p = document.createElement("p");
          const a = document.createElement("a");
          a.href = el.getAttribute("href");
          a.textContent = el.textContent.trim();
          p.append(a);
          content.push(p);
          return;
        }
        content.push(el);
      });
      if (content.length) cells.push([content]);
    });
    if (!cells.length) cells.push([""]);
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-text", cells });
    root.replaceWith(block);
  }

  // tools/importer/parsers/columns-header.js
  var ROOT_SEL2 = ".ticker-strip, .grid-layout.grid-images, .grid-layout.tablet-1-column";
  function findRoot6(element) {
    if (element.matches && element.matches(ROOT_SEL2)) return element;
    return element.querySelector(ROOT_SEL2) || element;
  }
  function tickerCells(root) {
    const track = root.querySelector(".ticker-track") || root;
    let words = [...track.querySelectorAll("span")].filter((s) => !s.classList.contains("ticker-sep")).filter((s) => !s.querySelector("span")).map((s) => s.textContent.trim()).filter((t) => t && t !== "\xB7" && t !== "\u2022" && t !== "|");
    if (words.length < 2) {
      const split = (track.textContent || "").split(/[·•]/).map((t) => t.replace(/\s+/g, " ").trim()).filter(Boolean);
      if (split.length > words.length) words = split;
    }
    const half = words.length / 2;
    if (words.length > 1 && Number.isInteger(half) && words.slice(0, half).join("\0") === words.slice(half).join("\0")) {
      words = words.slice(0, half);
    }
    return words;
  }
  function imageCells(root) {
    return [...root.querySelectorAll("img")].map((img) => img.closest("picture") || img);
  }
  function splitCells(root) {
    const cells = [];
    [...root.children].forEach((child) => {
      if (child.matches("img, picture")) {
        cells.push(child);
        return;
      }
      if (!child.textContent.trim()) {
        const img = child.querySelector("img");
        if (img) cells.push(img.closest("picture") || img);
        return;
      }
      const content = [];
      child.querySelectorAll('h1, h2, h3, h4, h5, h6, p, ul, ol, img, a.button, a[class*="button"]').forEach((el) => {
        if (content.some((c) => c.contains && c.contains(el))) return;
        if (el.tagName === "IMG") {
          content.push(el.closest("picture") || el);
        } else if (el.tagName === "A") {
          const p = child.ownerDocument.createElement("p");
          const a = child.ownerDocument.createElement("a");
          a.href = el.getAttribute("href");
          a.textContent = el.textContent.trim();
          p.append(a);
          content.push(p);
        } else if (el.textContent.trim()) {
          content.push(el);
        }
      });
      cells.push(content.length ? content : child);
    });
    return cells;
  }
  function parse7(element, { document }) {
    const root = findRoot6(element);
    let name = "columns-header";
    let row;
    if (root.classList.contains("ticker-strip") || root.querySelector(".ticker-track")) {
      row = tickerCells(root);
    } else if (root.classList.contains("grid-images")) {
      name = "columns-header (alt)";
      row = imageCells(root);
    } else {
      row = splitCells(root);
    }
    if (!row.length) row = [""];
    const rows = [row];
    if (name === "columns-header (alt)") {
      const next = root.nextElementSibling;
      const wide = next && next.matches(".utility-margin-top-lg") && next.querySelector("img.gallery-img--wide");
      if (wide) {
        rows.push([wide.closest("picture") || wide]);
        next.remove();
      }
    }
    const block = WebImporter.Blocks.createBlock(document, { name, cells: rows });
    root.replaceWith(block);
  }

  // tools/importer/parsers/accordion-faq.js
  function findRoot7(element) {
    if (element.matches && element.matches(".faq-list")) return element;
    return element.querySelector(".faq-list") || element;
  }
  function parse8(element, { document }) {
    const root = findRoot7(element);
    let items = [...root.querySelectorAll(":scope > .faq-item")];
    if (!items.length) items = [...root.querySelectorAll(".faq-item")];
    const cells = [];
    items.forEach((item) => {
      const q = item.querySelector(".faq-question, button, summary, h3, h4");
      let question = "";
      if (q) {
        const label = [...q.querySelectorAll("span")].find((s) => !s.classList.contains("faq-icon") && s.textContent.trim());
        question = (label || q).textContent.replace(/\s+/g, " ").trim();
      }
      const a = item.querySelector(".faq-answer");
      let answer = "";
      if (a) {
        const blocks = a.querySelector("p, ul, ol, h1, h2, h3, h4, h5, h6");
        if (blocks) {
          answer = [...a.childNodes].filter((n) => n.nodeType === 1 || n.textContent.trim());
        } else {
          const p = document.createElement("p");
          p.append(...a.childNodes);
          answer = p.textContent.trim() ? [p] : "";
        }
      }
      if (!question && !answer) return;
      cells.push([question, answer]);
    });
    if (!cells.length) cells.push(["", ""]);
    const block = WebImporter.Blocks.createBlock(document, { name: "accordion-faq", cells });
    root.replaceWith(block);
  }

  // tools/importer/parsers/columns-steps.js
  function findRoot8(element) {
    if (element.matches && element.matches(".editorial-index")) return element;
    return element.querySelector(".editorial-index") || element;
  }
  function parse9(element, { document }) {
    const root = findRoot8(element);
    let items = [...root.querySelectorAll(":scope > .editorial-index-item")];
    if (!items.length) items = [...root.querySelectorAll(".editorial-index-item")];
    const cells = [];
    items.forEach((item) => {
      let number = "";
      const numEl = item.querySelector(".editorial-index-number");
      if (numEl) {
        number = numEl.textContent.trim();
      } else {
        number = [...item.childNodes].filter((n) => n.nodeType === 3 || n.nodeType === 1 && !n.querySelector("h1, h2, h3, h4, h5, h6, p")).map((n) => n.textContent.trim()).join(" ").trim();
      }
      const bodyEl = [...item.children].find((c) => c !== numEl && c.querySelector("h1, h2, h3, h4, h5, h6, p")) || item;
      const body = [];
      bodyEl.querySelectorAll("h1, h2, h3, h4, h5, h6, p, ul, ol").forEach((el) => {
        if (el === numEl || body.some((b) => b.contains(el))) return;
        if (el.textContent.trim()) body.push(el);
      });
      if (!number && !body.length) return;
      cells.push([number, body.length ? body : ""]);
    });
    if (!cells.length) cells.push(["", ""]);
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-steps", cells });
    root.replaceWith(block);
  }

  // tools/importer/parsers/columns-sidebar.js
  function findRoot9(element) {
    const sel = ".grid-layout.grid-align-center";
    if (element.matches && element.matches(sel)) return element;
    return element.querySelector(sel) || element;
  }
  function textP3(document, text) {
    const p = document.createElement("p");
    p.textContent = text;
    return p;
  }
  function columnContent(col, document) {
    const out = [];
    const quote = col.matches("blockquote") ? col : col.querySelector("blockquote, .pull-quote");
    if (quote) {
      const body = quote.querySelector(".pull-quote-body") || quote.querySelector("p");
      const cite = quote.querySelector("cite, .pull-quote-attribution");
      if (body && body.textContent.trim()) out.push(textP3(document, body.textContent.trim()));
      else if (!body) {
        const t = [...quote.childNodes].filter((n) => n !== cite).map((n) => n.textContent).join(" ").trim();
        if (t) out.push(textP3(document, t));
      }
      quote.querySelectorAll("p").forEach((p) => {
        if (p !== body && p.textContent.trim() && !(cite && cite.contains(p))) out.push(textP3(document, p.textContent.trim()));
      });
      if (cite && cite.textContent.trim()) {
        let c = cite.textContent.trim();
        if (!/^[—–-]/.test(c)) c = `\u2014 ${c}`;
        out.push(textP3(document, c));
      }
      return out;
    }
    col.querySelectorAll("h1, h2, h3, h4, h5, h6, p, ul, ol, img").forEach((el) => {
      if (out.some((o) => o.contains && o.contains(el))) return;
      if (el.tagName === "IMG") out.push(el.closest("picture") || el);
      else if (el.textContent.trim()) out.push(el);
    });
    return out;
  }
  function parse10(element, { document }) {
    const root = findRoot9(element);
    const cols = [...root.children].filter((c) => c.textContent.trim() || c.querySelector("img"));
    const row = cols.map((col) => {
      const content = columnContent(col, document);
      return content.length ? content : "";
    });
    while (row.length < 2) row.push("");
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-sidebar", cells: [row] });
    root.replaceWith(block);
  }

  // tools/importer/transformers/wknd-adventures-cleanup.js
  var CATALOG_CLEANUP_RULES = [];
  function normalizeUrl(url) {
    if (!url) return "";
    try {
      const u = new URL(url, "https://wknd-adventures.com/");
      let path = u.pathname.replace(/\/index\.html?$/i, "/");
      if (path.length > 1) path = path.replace(/\/+$/, "");
      return `${u.host.toLowerCase().replace(/^www\./, "")}${path}`;
    } catch (e) {
      return String(url).split(/[?#]/)[0].replace(/\/+$/, "");
    }
  }
  function currentPageUrl(payload, document) {
    const p = payload && payload.params || {};
    return p.originalURL || p.url || payload && payload.url || document && document.documentURI || "";
  }
  function selectorOf(entry) {
    if (!entry) return null;
    if (typeof entry === "string") return entry;
    return entry.selector || entry.css || null;
  }
  function pageCleanupFor(pageCleanup, url) {
    if (!pageCleanup) return [];
    const target = normalizeUrl(url);
    if (Array.isArray(pageCleanup)) {
      const out = [];
      pageCleanup.forEach((entry) => {
        if (!entry || typeof entry !== "object") return;
        const entryUrl = entry.url || entry.page || entry.pageUrl;
        if (!entryUrl || normalizeUrl(entryUrl) !== target) return;
        const list = entry.selectors || entry.rules || (entry.selector ? [entry.selector] : []);
        out.push(...list);
      });
      return out;
    }
    if (typeof pageCleanup === "object") {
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
  function transform(hookName, element, payload) {
    const document = payload && payload.document || element.ownerDocument || element;
    const root = element;
    if (hookName === "beforeTransform") {
      const template = payload && payload.template || {};
      const pageSelectors = pageCleanupFor(template.pageCleanup, currentPageUrl(payload, document));
      pageSelectors.forEach((entry) => {
        const sel = selectorOf(entry);
        if (!sel) return;
        const matches = safeQueryAll(root, sel);
        if (matches.length === 1) matches[0].remove();
      });
      CATALOG_CLEANUP_RULES.forEach((entry) => {
        const sel = selectorOf(entry);
        if (!sel) return;
        safeQueryAll(root, sel).forEach((el) => {
          if (!el.closest("main")) el.remove();
        });
      });
      const base = currentPageUrl(payload, document);
      if (base) {
        safeQueryAll(root, "img[src]").forEach((img) => {
          const src = img.getAttribute("src");
          if (!src || /^(https?:|data:)/i.test(src)) return;
          try {
            img.setAttribute("src", new URL(src, base).href);
          } catch (e) {
          }
        });
        const SITE_HOSTS = ["wknd-adventures.com", "www.wknd-adventures.com", "wkndadventures.com", "www.wkndadventures.com"];
        safeQueryAll(root, "a[href]").forEach((a) => {
          const href = a.getAttribute("href");
          if (!href || /^(#|mailto:|tel:|javascript:)/i.test(href)) return;
          let u;
          try {
            u = new URL(href, base);
          } catch (e) {
            return;
          }
          if (!SITE_HOSTS.includes(u.hostname.toLowerCase())) return;
          let p = u.pathname.replace(/\/index\.html?$/i, "/").replace(/\.html?$/i, "");
          if (p.length > 1) p = p.replace(/\/+$/, "");
          a.setAttribute("href", `${p || "/"}${u.search}${u.hash}`);
        });
      }
      safeQueryAll(root, "#main-content figure figcaption").forEach((cap) => {
        const text = cap.textContent.trim();
        if (!text || cap.querySelector("em, i")) return;
        const em = document.createElement("em");
        em.textContent = text;
        cap.replaceChildren(em);
      });
      safeQueryAll(root, "#main-content .button-group").forEach((group) => {
        if (group.closest(".hero-section, .featured-article")) return;
        const paragraphs = [...group.querySelectorAll("a[href]")].map((a) => {
          const p = document.createElement("p");
          const cls = a.className || "";
          let wrap = null;
          if (/button--ghost/.test(cls)) wrap = document.createElement("em");
          else if (/(^|\s)accent-button(\s|$)/.test(cls)) {
            wrap = document.createElement("strong");
            wrap.append(document.createElement("em"));
          } else if (/(^|\s)button(\s|$)/.test(cls)) wrap = document.createElement("strong");
          const link = document.createElement("a");
          link.setAttribute("href", a.getAttribute("href"));
          link.textContent = a.textContent.trim();
          if (wrap) {
            (wrap.querySelector("em") || wrap).append(link);
            p.append(wrap);
          } else p.append(link);
          return p;
        });
        if (paragraphs.length) group.replaceWith(...paragraphs);
      });
    }
    if (hookName === "afterTransform") {
      WebImporter.DOMUtils.remove(root, [
        "a.skip-link",
        ".navbar",
        "header",
        "nav.nav-menu",
        "footer",
        ".footer",
        '[class*="cookie"]',
        '[id*="cookie"]',
        '[class*="consent"]',
        '[id*="onetrust"]',
        "dialog",
        '[role="dialog"]'
      ]);
      WebImporter.DOMUtils.remove(root, [
        "script",
        "style",
        "noscript",
        "link",
        "iframe",
        "svg",
        ".overlay",
        ".team-profile-spacer"
      ]);
      safeQueryAll(root, "*").forEach((el) => {
        [...el.attributes].forEach(({ name }) => {
          if (name === "style" || name === "onclick" || name.startsWith("data-track") || name.startsWith("data-analytics") || name.startsWith("data-gtm")) {
            el.removeAttribute(name);
          }
        });
      });
    }
  }

  // tools/importer/transformers/wknd-adventures-sections.js
  var MARKER = "data-excat-section-id";
  var FIRST_MARKER = "data-excat-section-first";
  var STYLE_MARKER = "data-excat-section-style";
  function matchAll(root, selectors) {
    const out = [];
    (selectors || []).forEach((sel) => {
      try {
        root.querySelectorAll(sel).forEach((el) => out.push(el));
      } catch (e) {
      }
    });
    return out;
  }
  function collectOccurrences(root, sections) {
    const owner = /* @__PURE__ */ new Map();
    sections.forEach((section) => {
      const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
      matchAll(root, selectors).forEach((el) => {
        if (!owner.has(el)) owner.set(el, section);
      });
    });
    const elements = [...owner.keys()].filter((el) => ![...owner.keys()].some((other) => other !== el && other.contains(el))).sort((a, b) => a.compareDocumentPosition(b) & 4 ? -1 : 1);
    return elements.map((el) => ({ el, section: owner.get(el) }));
  }
  function transform2(hookName, element, payload) {
    const template = payload && payload.template || {};
    const sections = template.sections || [];
    if (sections.length < 2) return;
    const document = payload && payload.document || element.ownerDocument;
    if (hookName === "beforeTransform") {
      const occurrences = collectOccurrences(element, sections);
      for (let i = occurrences.length - 1; i >= 0; i -= 1) {
        const { el, section } = occurrences[i];
        const styles = section.style ? [section.style] : [];
        if (el.querySelector(":scope > .container--narrow")) styles.push("narrow");
        if (el.querySelector(":scope > .utility-text-align-center")) styles.push("centered");
        const style = styles.join(", ");
        const styled = !!style;
        if (i > 0 || styled) {
          const hr = document.createElement("hr");
          if (styled) {
            hr.setAttribute(MARKER, section.id);
            hr.setAttribute(STYLE_MARKER, style);
          }
          if (i === 0) hr.setAttribute(FIRST_MARKER, "");
          el.before(hr);
        }
      }
    }
    if (hookName === "afterTransform") {
      const byId = new Map(sections.map((s) => [s.id, s]));
      const markers = [...element.querySelectorAll(`hr[${MARKER}]`)];
      for (let i = markers.length - 1; i >= 0; i -= 1) {
        const hr = markers[i];
        const section = byId.get(hr.getAttribute(MARKER));
        const style = hr.getAttribute(STYLE_MARKER) || section && section.style;
        if (section && style) {
          let next = hr.nextElementSibling;
          while (next && next.tagName !== "HR") next = next.nextElementSibling;
          const meta = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: { style }
          });
          if (next) next.before(meta);
          else hr.parentElement.append(meta);
        }
        if (hr.hasAttribute(FIRST_MARKER)) hr.remove();
        else {
          hr.removeAttribute(MARKER);
          hr.removeAttribute(STYLE_MARKER);
        }
      }
      element.querySelectorAll(`hr[${FIRST_MARKER}]`).forEach((hr) => hr.remove());
    }
  }

  // tools/importer/import-content-page.js
  var PAGE_TEMPLATE = {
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
  var parsers = {
    "hero-page": parse,
    "hero-article": parse2,
    "columns-featured": parse3,
    "tabs-activity": parse4,
    "cards-story": parse5,
    "cards-text": parse6,
    "columns-header": parse7,
    "accordion-faq": parse8,
    "columns-steps": parse9,
    "columns-sidebar": parse10
  };
  var sectionTransformers = [transform2];
  var fragmentTransformers = [];
  var lateTransformers = [...sectionTransformers, ...fragmentTransformers];
  var correctionTransformers = [];
  var transformers = [transform, ...lateTransformers, ...correctionTransformers];
  var earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
  var CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));
  function executeTransformers(hookName, element, payload, list = transformers) {
    var _a, _b;
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), { template: ((_b = (_a = payload.params) == null ? void 0 : _a.targets) == null ? void 0 : _b.template) || PAGE_TEMPLATE });
    list.forEach((fn) => {
      try {
        fn(hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document, template, url) {
    const pageBlocks = [];
    const pageKey = (u) => {
      try {
        const { origin, pathname } = new URL(u);
        return `${origin}${pathname.replace(/\/$/, "")}`;
      } catch (e) {
        return u;
      }
    };
    const key = pageKey(url);
    const claim = (blockDef, selector) => {
      let matches = [];
      try {
        matches = document.querySelectorAll(selector);
      } catch (e) {
        return;
      }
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
  function markPageTargets(payload) {
    const { document, params } = payload;
    executeTransformers("beforeTransform", document.body, payload, earlyTransformers);
    const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
      element.setAttribute("data-excat-block", String(i));
      return { name, selector };
    });
    const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
      const targets = [];
      (section.selector || []).forEach((s) => {
        try {
          document.querySelectorAll(s).forEach((el) => {
            if (!el.hasAttribute("data-excat-section")) targets.push(el);
          });
        } catch (e) {
        }
      });
      if (!targets.length) return section;
      targets.forEach((el) => el.setAttribute("data-excat-section", String(i)));
      return __spreadProps(__spreadValues({}, section), { selector: [`[data-excat-section="${i}"]`] });
    });
    params.targets = { blocks, template: __spreadProps(__spreadValues({}, PAGE_TEMPLATE), { sections }) };
  }
  var import_content_page_default = {
    preprocess: (payload) => {
      if (CATALOG) markPageTargets(payload);
    },
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      params.fragments = [];
      if (!params.targets) markPageTargets(payload);
      const pageBlocks = params.targets.blocks.map((block, i) => __spreadProps(__spreadValues({}, block), { element: document.querySelector(`[data-excat-block="${i}"]`) })).filter((block) => block.element);
      executeTransformers("beforeTransform", main, __spreadProps(__spreadValues({}, payload), { pageBlocks }), lateTransformers);
      pageBlocks.forEach((block) => {
        if (!main.contains(block.element)) return;
        const parser = parsers[block.name];
        if (!parser) return;
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      });
      executeTransformers("afterTransform", main, payload);
      main.appendChild(document.createElement("hr"));
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      params.fragments.forEach(({ element }) => {
        executeTransformers("afterTransform", element, payload, earlyTransformers);
        WebImporter.rules.transformBackgroundImages(element, document);
        WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
      });
      const rawPath = new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html?$/, "");
      const path = WebImporter.FileUtils.sanitizePath(rawPath === "" ? "/index" : rawPath);
      return [{
        element: main,
        path,
        report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) }
      }, ...params.fragments];
    }
  };
  return __toCommonJS(import_content_page_exports);
})();
