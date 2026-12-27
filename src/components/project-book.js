/**
 * The cookbook that holds the projects: a tab for each one, and two pages for
 * the one that is open. Each project also has its own address, as in
 * /#bento-house, so it can be linked to directly.
 */

import { find, findAll } from '../utils/dom.js';
import { html } from '../utils/html.js';
import { scrollBehavior } from '../utils/motion.js';
import { activatePictureGallery } from './picture-gallery.js';
import { projectPages, projectPictures } from './project-page.js';

/** How far each arrow key moves through the tabs. */
const TAB_STEPS = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

/** Matches the screens where project-book.css folds the two pages into one column. */
const FOLDED = window.matchMedia('(width < 960px)');

function tabId({ id }) {
  return `tab-${id}`;
}

function projectTab(project) {
  return html`
    <button
      class="project-tab"
      type="button"
      role="tab"
      id="${tabId(project)}"
      aria-controls="project-pages"
    >
      <img class="project-tab__sticker" src="${project.sticker}" alt="" width="80" height="80" />
      ${project.name}
    </button>
  `;
}

export function createProjectBook(book, projects) {
  const tabList = find('.project-book__tabs', book);
  const pages = find('.project-book__pages', book);
  let openIndex = 0;

  tabList.style.setProperty('--tab-count', projects.length);
  tabList.innerHTML = html`${projects.map(projectTab)}`;
  const tabs = findAll('.project-tab', tabList);

  function wrapIndex(index) {
    return (index + projects.length) % projects.length;
  }

  function connectGallery(project) {
    const gallery = find('.picture-gallery', pages);
    if (!gallery) return;

    const features = findAll('.feature[data-picture]', pages);
    const { show } = activatePictureGallery(gallery, {
      pictures: projectPictures(project),
      onChange(index) {
        for (const feature of features) {
          feature.setAttribute('aria-pressed', Number(feature.dataset.picture) === index);
        }
      },
    });

    for (const feature of features) {
      feature.addEventListener('click', () => {
        show(Number(feature.dataset.picture));
        // The gallery sits above the features once the book folds, so bring it back into view.
        if (FOLDED.matches) gallery.scrollIntoView({ behavior: scrollBehavior, block: 'center' });
      });
    }
  }

  function render({ isTurning }) {
    const project = projects[openIndex];
    const nextIndex = wrapIndex(openIndex + 1);
    const nextProject = nextIndex === openIndex ? null : projects[nextIndex];

    tabs.forEach((tab, index) => {
      const isSelected = index === openIndex;
      tab.setAttribute('aria-selected', isSelected);
      tab.tabIndex = isSelected ? 0 : -1;
    });

    pages.setAttribute('aria-labelledby', tabId(project));
    pages.innerHTML = projectPages(project, { nextProject, isTurning });
    connectGallery(project);

    find('.project-next', pages)?.addEventListener('click', () => {
      openProject(nextIndex);
      book.scrollIntoView({ behavior: scrollBehavior, block: 'start' });
    });
  }

  function openProject(index) {
    openIndex = index;
    render({ isTurning: true });
    rememberInAddress(projects[index]);
  }

  function openFromAddress() {
    const index = projects.findIndex(({ id }) => `#${id}` === window.location.hash);
    if (index === -1) return;
    openProject(index);
    book.scrollIntoView();
  }

  tabs.forEach((tab, index) => tab.addEventListener('click', () => openProject(index)));

  tabList.addEventListener('keydown', (event) => {
    const step = TAB_STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    openProject(wrapIndex(openIndex + step));
    tabs[openIndex].focus();
  });

  window.addEventListener('hashchange', openFromAddress);

  render({ isTurning: false });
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
