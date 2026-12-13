import { toClassName } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

const HEADINGS = 'h1, h2, h3, h4, h5, h6';

/**
 * If a panel consists only of a link to a local path, replace it with that fragment.
 * @param {HTMLElement} panel
 * @returns {Promise<boolean>} true when the panel content was replaced by a fragment
 */
async function loadPanelFragment(panel) {
  const links = panel.querySelectorAll('a');
  if (links.length !== 1) return false;
  const link = links[0];
  if (panel.textContent.trim() !== link.textContent.trim()) return false;
  let path;
  try {
    const url = new URL(link.getAttribute('href'), window.location.href);
    if (url.origin !== window.location.origin) return false;
    path = url.pathname;
  } catch (e) {
    return false;
  }
  if (!path.includes('/fragments/')) return false;
  const fragment = await loadFragment(path);
  if (!fragment) return false;
  panel.replaceChildren(...fragment.childNodes);
  return true;
}

/** An element that holds only an image (EDS wraps bare pictures in a paragraph). */
function isPictureOnly(el) {
  return !!el.querySelector('picture, img') && !el.textContent.trim();
}

/** The picture (or bare img) inside an image-only element. */
function mediaOf(el) {
  return el.querySelector('picture') || el.querySelector('img');
}

/**
 * Article cards: each image-only paragraph starts a card (image, tag, heading, teaser).
 * @param {HTMLElement} panel
 */
function buildCards(panel) {
  const ul = document.createElement('ul');
  ul.className = 'tabs-activity-cards';
  const intro = [];
  let body = null;

  [...panel.children].forEach((el) => {
    if (isPictureOnly(el)) {
      const li = document.createElement('li');
      li.className = 'tabs-activity-card';
      const image = document.createElement('div');
      image.className = 'tabs-activity-card-image';
      image.append(mediaOf(el));
      body = document.createElement('div');
      body.className = 'tabs-activity-card-body';
      li.append(image, body);
      ul.append(li);
      el.remove();
    } else if (body) {
      body.append(el);
    } else {
      intro.push(el);
    }
  });

  ul.querySelectorAll('.tabs-activity-card').forEach((li) => {
    const cardBody = li.querySelector('.tabs-activity-card-body');
    if (!cardBody.children.length) cardBody.remove();
    else {
      // a short paragraph before the heading is the tag/eyebrow
      const heading = cardBody.querySelector(HEADINGS);
      const first = cardBody.firstElementChild;
      if (heading && first && first !== heading && first.tagName === 'P'
        && !first.querySelector('a, picture') && first.textContent.trim().length <= 40) {
        first.classList.add('tabs-activity-card-tag');
      }
    }

    // the whole card is clickable when it has exactly one destination
    const hrefs = [...new Set([...li.querySelectorAll('a[href]')].map((a) => a.href))];
    if (hrefs.length === 1) {
      li.querySelector('a[href]').classList.add('tabs-activity-card-link');
      li.classList.add('tabs-activity-card-linked');
    }
  });

  panel.classList.add('tabs-activity-panel-cards');
  panel.replaceChildren(...intro, ul);
}

/**
 * Team profile: portrait + name (+ role) beside the bio paragraphs.
 * @param {HTMLElement} panel
 */
function buildProfile(panel) {
  const children = [...panel.children];
  const pictureEl = children.find(isPictureOnly);
  const after = children.slice(children.indexOf(pictureEl) + 1);

  const intro = document.createElement('div');
  intro.className = 'tabs-activity-profile-intro';
  const image = document.createElement('div');
  image.className = 'tabs-activity-profile-image';
  image.append(mediaOf(pictureEl));
  intro.append(image);

  // name: a heading or a paragraph that is only bold text
  const [nameEl] = after;
  const strong = nameEl && nameEl.querySelector('strong, b');
  if (nameEl && (nameEl.matches(HEADINGS)
    || (strong && strong.textContent.trim() === nameEl.textContent.trim()))) {
    nameEl.classList.add('tabs-activity-profile-name');
    intro.append(nameEl);
    after.shift();
    // role: a short line directly after the name, when a bio follows it
    const [roleEl] = after;
    if (roleEl && after.length > 1 && roleEl.tagName === 'P'
      && roleEl.textContent.trim().length <= 80 && !roleEl.querySelector('picture')) {
      roleEl.classList.add('tabs-activity-profile-role');
      intro.append(roleEl);
      after.shift();
    }
  }

  const bio = document.createElement('div');
  bio.className = 'tabs-activity-profile-bio';
  bio.append(...after);

  const profile = document.createElement('div');
  profile.className = 'tabs-activity-profile';
  profile.append(intro);
  if (bio.children.length) profile.append(bio);

  // anything authored before the portrait stays above the profile
  const before = children.slice(0, children.indexOf(pictureEl));
  pictureEl.remove();
  panel.classList.add('tabs-activity-panel-profile');
  panel.replaceChildren(...before, profile);
}

/**
 * Pick the panel layout from its content: several images = article cards,
 * one image followed by long text = profile, otherwise leave it as authored.
 * @param {HTMLElement} panel
 */
function shapePanel(panel) {
  const pictures = [...panel.children].filter(isPictureOnly);
  if (!pictures.length) return;
  if (pictures.length > 1) {
    buildCards(panel);
    return;
  }
  const textAfter = [...panel.children]
    .slice([...panel.children].indexOf(pictures[0]) + 1)
    .map((el) => el.textContent.trim()).join(' ');
  if (textAfter.length > 280) buildProfile(panel);
  else buildCards(panel);
}

export default async function decorate(block) {
  const tablist = document.createElement('div');
  tablist.className = 'tabs-activity-list';
  tablist.setAttribute('role', 'tablist');

  const rows = [...block.children].filter((row) => row.firstElementChild
    && row.firstElementChild.textContent.trim());
  // drop empty rows
  [...block.children].forEach((row) => { if (!rows.includes(row)) row.remove(); });

  const usedIds = new Set();
  const panelLoads = [];

  rows.forEach((row, i) => {
    const tab = row.firstElementChild;
    let id = toClassName(tab.textContent) || `tab-${i + 1}`;
    if (usedIds.has(id)) id = `${id}-${i + 1}`;
    usedIds.add(id);

    // panel holds every remaining cell
    const panel = document.createElement('div');
    panel.className = 'tabs-activity-panel';
    panel.id = `tabpanel-${id}`;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', `tab-${id}`);
    panel.setAttribute('aria-hidden', i !== 0);
    [...row.children].slice(1).forEach((cell) => panel.append(...cell.childNodes));
    row.replaceWith(panel);
    panelLoads.push(loadPanelFragment(panel).then((isFragment) => {
      if (!isFragment) shapePanel(panel);
    }));

    const button = document.createElement('button');
    button.className = 'tabs-activity-tab';
    button.id = `tab-${id}`;
    button.type = 'button';
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', panel.id);
    button.setAttribute('aria-selected', i === 0);
    button.tabIndex = i === 0 ? 0 : -1;
    button.classList.toggle('is-active', i === 0);
    button.append(...tab.childNodes);
    button.querySelectorAll('p').forEach((p) => p.replaceWith(...p.childNodes));

    button.addEventListener('click', () => {
      block.querySelectorAll(':scope > .tabs-activity-panel').forEach((p) => p.setAttribute('aria-hidden', true));
      tablist.querySelectorAll('button').forEach((btn) => {
        btn.setAttribute('aria-selected', false);
        btn.classList.remove('is-active');
        btn.tabIndex = -1;
      });
      panel.setAttribute('aria-hidden', false);
      button.setAttribute('aria-selected', true);
      button.classList.add('is-active');
      button.tabIndex = 0;
    });
    tablist.append(button);
  });

  tablist.addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    const buttons = [...tablist.querySelectorAll('button')];
    const current = buttons.indexOf(document.activeElement);
    if (current < 0) return;
    let next = current;
    if (e.key === 'ArrowRight') next = (current + 1) % buttons.length;
    if (e.key === 'ArrowLeft') next = (current - 1 + buttons.length) % buttons.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = buttons.length - 1;
    e.preventDefault();
    buttons[next].focus();
    buttons[next].click();
  });

  block.prepend(tablist);
  await Promise.all(panelLoads);
}
