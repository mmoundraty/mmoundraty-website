/** A row of pictures that slides sideways, with arrows, dots and a caption. */

import { find, findAll } from '../utils/dom.js';
import { html } from '../utils/html.js';
import { scrollBehavior } from '../utils/motion.js';

const CHEVRON_LEFT = 'M15 5l-7 7 7 7';
const CHEVRON_RIGHT = 'M9 5l7 7-7 7';

function arrowButton({ direction, label, path }) {
  return html`
    <button
      class="picture-gallery__arrow"
      type="button"
      data-direction="${direction}"
      aria-label="${label}"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}" /></svg>
    </button>
  `;
}

function dotButton(picture, index) {
  return html`
    <button
      class="picture-gallery__dot"
      type="button"
      aria-label="Picture ${index + 1}: ${picture.caption}"
      aria-pressed="${index === 0}"
    ></button>
  `;
}

function controls(pictures) {
  return html`
    <div class="picture-gallery__controls">
      ${arrowButton({ direction: -1, label: 'Previous picture', path: CHEVRON_LEFT })}
      ${pictures.map(dotButton)}
      ${arrowButton({ direction: 1, label: 'Next picture', path: CHEVRON_RIGHT })}
    </div>
  `;
}

function pictureSlide({ src, alt, isDrawing }) {
  const drawingClass = isDrawing ? 'picture-gallery__picture--drawing' : '';
  return html`
    <img
      class="picture-gallery__picture ${drawingClass}"
      src="${src}"
      alt="${alt}"
      width="1400"
      height="788"
    />
  `;
}

/** @param {import('../../content/projects/index.js').Picture[]} pictures */
export function pictureGallery(pictures) {
  return html`
    <div class="picture-gallery">
      ${pictures.length > 1 ? controls(pictures) : ''}
      <div class="photo-frame ink-box">
        <div class="picture-gallery__track" tabindex="0" role="group" aria-label="Pictures">
          ${pictures.map(pictureSlide)}
        </div>
      </div>
      <p class="picture-gallery__caption handwritten">${pictures[0].caption}</p>
    </div>
  `;
}

/**
 * Makes a gallery on the page respond to clicks, swipes and arrow keys.
 *
 * @param {HTMLElement} gallery
 * @param {import('../../content/projects/index.js').Picture[]} pictures
 */
export function activatePictureGallery(gallery, pictures) {
  const track = find('.picture-gallery__track', gallery);
  const caption = find('.picture-gallery__caption', gallery);
  const dots = findAll('.picture-gallery__dot', gallery);

  function distanceBetweenPictures() {
    return track.clientWidth + parseFloat(getComputedStyle(track).columnGap);
  }

  /** Keeps an index in range. Phones scroll a little past both ends before springing back. */
  function clampIndex(index) {
    return Math.min(Math.max(index, 0), pictures.length - 1);
  }

  function currentIndex() {
    return clampIndex(Math.round(track.scrollLeft / distanceBetweenPictures()));
  }

  /** Slides to a neighbor, but goes straight to anything further away. */
  function show(index) {
    const left = index * distanceBetweenPictures();
    const isNeighbor = Math.abs(index - currentIndex()) <= 1;
    track.scrollTo({ left, behavior: isNeighbor ? scrollBehavior : 'instant' });
  }

  /** Goes round: the last picture leads to the first, and the first to the last. */
  function step(direction) {
    show((currentIndex() + direction + pictures.length) % pictures.length);
  }

  track.addEventListener(
    'scroll',
    () => {
      const index = currentIndex();
      caption.textContent = pictures[index].caption;
      dots.forEach((dot, dotIndex) => dot.setAttribute('aria-pressed', dotIndex === index));
    },
    { passive: true },
  );

  track.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    step(event.key === 'ArrowRight' ? 1 : -1);
  });

  dots.forEach((dot, index) => dot.addEventListener('click', () => show(index)));

  for (const arrow of findAll('.picture-gallery__arrow', gallery)) {
    arrow.addEventListener('click', () => step(Number(arrow.dataset.direction)));
  }
}
