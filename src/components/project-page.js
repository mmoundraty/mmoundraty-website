/**
 * The two pages of the open book: the projects of a category on the left, and
 * the one that is picked on the right. This file only describes the markup;
 * project-book.js makes it respond.
 */

import { html } from '../utils/html.js';
import { detailRows } from './detail-list.js';
import { pictureGallery } from './picture-gallery.js';

/**
 * @typedef {import('../../content/projects/index.js').Project} Project
 * @typedef {import('../utils/book-pages.js').BookPage} BookPage
 */

function projectOption({ id, icon, name, summary }, openProject) {
  return html`
    <li>
      <button
        class="project-option"
        type="button"
        data-project="${id}"
        aria-current="${id === openProject.id}"
      >
        <span class="project-option__icon">
          <img src="${icon}" alt="" width="200" height="180" />
        </span>
        <b class="project-option__name">${name}</b>
        <small class="project-option__summary">${summary}</small>
      </button>
    </li>
  `;
}

function projectList(projects, openProject) {
  return html`
    <ul class="project-list">
      ${projects.map((project) => projectOption(project, openProject))}
    </ul>
  `;
}

/** A link without an address is a placeholder. */
function projectLink({ text, url }, isMain) {
  if (!url) {
    return html`
      <button class="project-links__button button button--cream" type="button" disabled>
        ${text}
      </button>
    `;
  }

  const color = isMain ? '' : 'button--cream';
  return html`
    <a class="project-links__button button ${color}" href="${url}" target="_blank" rel="noopener">
      ${text}
    </a>
  `;
}

/** @param {Project} project */
function projectDetails({ name, description, pictures, facts, links }) {
  const mainLink = links.find(({ url }) => url);

  return html`
    <div class="project-page project-page--right">
      <h4 class="project-page__title">${name}</h4>
      <p class="project-page__description">${description}</p>
      ${pictureGallery(pictures)}
      <dl class="project-page__facts detail-list">${detailRows(facts)}</dl>
      <div class="project-links">${links.map((link) => projectLink(link, link === mainLink))}</div>
    </div>
  `;
}

/** @param {BookPage} page */
export function projectPages({ category, project }) {
  return html`
    <div class="project-page project-page--left">
      <h3 class="project-page__title">${category.name}</h3>
      ${
        project
          ? projectList(category.projects, project)
          : html`<p class="project-page__note handwritten">Projects coming soon.</p>`
      }
    </div>
    ${project ? projectDetails(project) : ''}
  `;
}
