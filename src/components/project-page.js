/**
 * The two pages of an open project. This file only describes the markup;
 * project-book.js makes it respond.
 */

import { html } from '../utils/html.js';
import { detailRows } from './detail-list.js';
import { pictureGallery } from './picture-gallery.js';

/**
 * @typedef {import('../../content/projects/index.js').Project} Project
 * @typedef {import('../../content/projects/index.js').Picture} Picture
 */

/**
 * The gallery pictures of a project, in the order of the features they belong to.
 *
 * @param {Project} project
 * @returns {Picture[]}
 */
export function projectPictures({ features }) {
  return features.map(({ picture }) => picture).filter(Boolean);
}

function projectIntro({ icon, name, summary }) {
  return html`
    <div class="project-intro">
      <img class="project-intro__icon" src="${icon}" alt="" width="200" height="180" />
      <h3 class="project-intro__name">${name}</h3>
      <p class="project-intro__summary handwritten">${summary}</p>
    </div>
  `;
}

/** A feature with a picture is a button that shows it. The others are plain text. */
function projectFeature({ icon, name, description, picture }, pictures) {
  const content = html`
    <span class="feature__icon"><img src="${icon}" alt="" width="200" height="180" /></span>
    <b class="feature__name">${name}</b>
    <small class="feature__description">${description}</small>
  `;

  if (!picture) return html`<div class="feature">${content}</div>`;

  const pictureIndex = pictures.indexOf(picture);
  return html`
    <button
      class="feature"
      type="button"
      data-picture="${pictureIndex}"
      aria-pressed="${pictureIndex === 0}"
    >
      ${content}
    </button>
  `;
}

function projectMedia({ diagram }, pictures) {
  if (pictures.length > 0) return pictureGallery(pictures);

  return html`
    <img
      class="project-diagram"
      src="${diagram.src}"
      alt="${diagram.alt}"
      width="560"
      height="300"
    />
  `;
}

function projectLink({ text, url }, index) {
  const color = index === 0 ? '' : 'button--cream';
  return html`
    <a class="project-links__button button ${color}" href="${url}" target="_blank" rel="noopener">
      ${text}
    </a>
  `;
}

function nextButton({ name }) {
  return html`<button class="project-next" type="button">Next: ${name}</button>`;
}

/**
 * @param {Project} project
 * @param {object} options
 * @param {Project | null} options.nextProject  Null when this is the only project.
 * @param {boolean} options.isTurning  Plays the page-turn animation.
 */
export function projectPages(project, { nextProject, isTurning }) {
  const pictures = projectPictures(project);
  const turning = isTurning ? 'project-page--turning' : '';

  return html`
    <div class="project-page project-page--left ${turning}">
      ${projectIntro(project)}
      <div class="feature-list">
        ${project.features.map((feature) => projectFeature(feature, pictures))}
      </div>
    </div>

    <div class="project-page project-page--right ${turning}">
      <div class="project-media">${projectMedia(project, pictures)}</div>
      <div class="project-facts">
        <dl class="project-facts__list detail-list">${detailRows(project.facts)}</dl>
        <div class="project-links">${project.links.map(projectLink)}</div>
        ${nextProject ? nextButton(nextProject) : ''}
      </div>
    </div>
  `;
}
