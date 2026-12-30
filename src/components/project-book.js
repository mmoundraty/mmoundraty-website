/**
 * The cookbook that holds the projects: a tab for each category, a list of its
 * projects on the left page and the one that is picked on the right. Each project and category also has its own
 * address, as in /#bento-house, so it can be linked to directly.
 */

import { bookPages, pageAt } from '../utils/book-pages.js';
import { find, findAll } from '../utils/dom.js';
import { html } from '../utils/html.js';
import { scrollBehavior } from '../utils/motion.js';
import { activatePictureGallery } from './picture-gallery.js';
import { projectPages } from './project-page.js';

/** How far each arrow key moves through the tabs. */
const TAB_STEPS = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

/** Matches the screens where project-book.css folds the two pages into one column. */
const FOLDED = window.matchMedia('(width < 960px)');

function tabId({ id }) {
  return `tab-${id}`;
}

function projectTab(category) {
  return html`
    <button
      class="project-tab"
      type="button"
      role="tab"
      id="${tabId(category)}"
      aria-controls="project-pages"
      aria-label="${category.name}"
    >
      <img class="project-tab__sticker" src="${category.sticker}" alt="" width="80" height="80" />
      <span class="project-tab__name">${category.name}</span>
      <span class="project-tab__short-name">${category.shortName}</span>
    </button>
  `;
}

/**
 * @param {HTMLElement} book
 * @param {import('../../content/projects/index.js').Category[]} categories
 */
export function createProjectBook(book, categories) {
  const tabList = find('.project-book__tabs', book);
  const paper = find('.project-book__pages', book);
  const pages = bookPages(categories);
  let openPage = pages[0];

  tabList.style.setProperty('--tab-count', categories.length);
  tabList.innerHTML = html`${categories.map(projectTab)}`;
  const tabs = findAll('.project-tab', tabList);

  function openTabIndex() {
    return categories.indexOf(openPage.category);
  }

  function render() {
    tabs.forEach((tab, index) => {
      const isSelected = index === openTabIndex();
      tab.setAttribute('aria-selected', isSelected);
      tab.tabIndex = isSelected ? 0 : -1;
    });

    paper.setAttribute('aria-labelledby', tabId(openPage.category));
    paper.innerHTML = projectPages(openPage);

    const gallery = find('.picture-gallery', paper);
    if (gallery) activatePictureGallery(gallery, openPage.project.pictures);

    for (const option of findAll('.project-option', paper)) {
      option.addEventListener('click', () => pickProject(option.dataset.project));
    }
  }

  function pickProject(id) {
    open(pageAt(pages, id));
    // The list was drawn again, so keyboard focus goes back to the same place in it.
    find(`[data-project="${id}"]`, paper).focus({ preventScroll: true });
    // The project sits below the list once the book folds, so bring it into view.
    if (FOLDED.matches) {
      find('.project-page--right', paper).scrollIntoView({ behavior: scrollBehavior });
    }
  }

  function open(page) {
    openPage = page;
    render();
    find('.project-page--right', paper)?.classList.add('project-page--turning');
    rememberInAddress(page);
  }

  function openTab(index) {
    open(pageAt(pages, categories.at(index % categories.length).id));
  }

  function openFromAddress() {
    const page = pageAt(pages, window.location.hash.slice(1));
    if (!page) return;
    open(page);
    book.scrollIntoView();
  }

  tabs.forEach((tab, index) => tab.addEventListener('click', () => openTab(index)));

  tabList.addEventListener('keydown', (event) => {
    const step = TAB_STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    openTab(openTabIndex() + step);
    tabs[openTabIndex()].focus();
  });

  window.addEventListener('hashchange', openFromAddress);

  render();
  openFromAddress();
}

/** Updates the address bar without adding a step to the Back button. */
function rememberInAddress({ id }) {
  try {
    window.history.replaceState(null, '', `#${id}`);
  } catch {
    // Some embedded previews do not allow it. The book works the same without.
  }
}
