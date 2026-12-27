/** A row of different-width photos that loops as it scrolls. */

import { find, findAll } from '../utils/dom.js';
import { html } from '../utils/html.js';
import { prefersReducedMotion, scrollBehavior } from '../utils/motion.js';
import { closestPhoto, distanceToPhoto } from '../utils/photo-positions.js';

const PIXELS_PER_SECOND = 32;
const SCROLL_FALLBACK_MS = 500;
const PAUSE_KEY = 'photo-strip-paused';

function photoImage({ src, alt, width, height }) {
  return html`
    <img
      class="photo-strip__photo"
      src="${src}"
      alt="${alt}"
      width="${width}"
      height="${height}"
      loading="lazy"
      draggable="false"
    />
  `;
}

function photoDot({ alt }, index) {
  return html`
    <button
      class="photo-strip__dot"
      type="button"
      aria-label="Show photo ${index + 1}: ${alt}"
      aria-pressed="${index === 0}"
      tabindex="${index === 0 ? 0 : -1}"
    ></button>
  `;
}

/** @param {import('../../content/photos.js').Photo[]} photos */
export function createPhotoStrip(strip, photos) {
  const track = find('.photo-strip__track', strip);
  const toggle = find('.photo-strip__toggle', strip);
  const dotList = find('.photo-strip__dots', strip);

  track.innerHTML = html`${photos.map(photoImage)}`;
  dotList.innerHTML = html`${photos.map(photoDot)}`;
  const images = findAll('img', track);
  const dots = findAll('button', dotList);

  // Keep one extra set on either side so the ends meet in both directions.
  function copyPhotos() {
    return images.map((image) => {
      const copy = image.cloneNode();
      copy.alt = '';
      return copy;
    });
  }

  track.prepend(...copyPhotos());
  track.append(...copyPhotos());

  let active = 0;
  let positions = [];
  let loopWidth = 0;

  function measure() {
    // Keep the same part of the photo in view when the window changes size.
    const offset = loopWidth
      ? distanceToPhoto(positions[active], track.scrollLeft, loopWidth) / loopWidth
      : 0;

    // Each position is the scroll offset that centers that photo.
    positions = images.map(
      (image) => image.offsetLeft + (image.offsetWidth - track.clientWidth) / 2,
    );
    loopWidth = images[0].offsetLeft - track.firstElementChild.offsetLeft;
    track.scrollLeft = positions[active] - offset * loopWidth;
  }

  new ResizeObserver(measure).observe(track);

  function updateDots() {
    const closest = closestPhoto(positions, track.scrollLeft, loopWidth);
    if (closest === active) return;

    dots[active].setAttribute('aria-pressed', false);
    dots[active].tabIndex = -1;
    active = closest;
    dots[active].setAttribute('aria-pressed', true);
    dots[active].tabIndex = 0;
  }

  // Move back to the identical spot in the middle set without animating the jump.
  function wrap() {
    if (track.scrollLeft < loopWidth / 2) track.scrollLeft += loopWidth;
    if (track.scrollLeft > loopWidth * 1.5) track.scrollLeft -= loopWidth;
  }

  track.addEventListener('scroll', updateDots);
  track.addEventListener('scrollend', wrap);

  const playback = createPlayback(track, toggle, wrap);
  enableDragging(track, playback);

  function show(index) {
    playback.browse();
    const left = distanceToPhoto(positions[index], track.scrollLeft, loopWidth);
    track.scrollBy({ left, behavior: scrollBehavior });
  }

  dots.forEach((dot, index) => dot.addEventListener('click', () => show(index)));

  strip.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const step = event.key === 'ArrowRight' ? 1 : -1;
    const current = dotList.contains(event.target) ? dots.indexOf(event.target) : active;
    const next = (current + step + photos.length) % photos.length;
    show(next);
    if (dotList.contains(event.target)) dots[next].focus({ preventScroll: true });
  });
}

function createPlayback(track, toggle, wrap) {
  let playing = !prefersReducedMotion;
  try {
    if (sessionStorage.getItem(PAUSE_KEY)) playing = false;
  } catch {
    // The controls still work when the browser blocks storage.
  }

  let visible = false;
  let browsing = false;
  let holding = false;
  let resumeTimer;
  let frame;
  let lastTime;
  let remainder = 0;

  function advance(time) {
    if (!playing || !visible || browsing) return;

    // Browsers can round scrollLeft to whole pixels. Carry the fraction forward.
    const elapsed = Math.min(time - lastTime, 100);
    lastTime = time;
    const left = track.scrollLeft + remainder + (elapsed * PIXELS_PER_SECOND) / 1000;
    track.scrollLeft = left;
    remainder = left - track.scrollLeft;
    wrap();
    frame = requestAnimationFrame(advance);
  }

  function updatePlayback() {
    cancelAnimationFrame(frame);
    toggle.classList.toggle('photo-strip__toggle--paused', !playing);
    toggle.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
    if (visible && playing && !browsing) {
      lastTime = performance.now();
      frame = requestAnimationFrame(advance);
    }
  }

  // Let a swipe finish coasting or a dot finish centering its photo.
  // Only the play button changes the visitor's autoplay choice.
  function finishBrowsing() {
    if (!browsing || holding) return;
    clearTimeout(resumeTimer);
    browsing = false;
    updatePlayback();
  }

  // A tap or an already-centered photo may never trigger a scrollend event.
  function waitForScrollEnd() {
    if (!browsing || holding) return;
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(finishBrowsing, SCROLL_FALLBACK_MS);
  }

  function browse() {
    if (!browsing) {
      browsing = true;
      cancelAnimationFrame(frame);
    }
    waitForScrollEnd();
  }

  function grab() {
    holding = true;
    clearTimeout(resumeTimer);
    browse();
  }

  function release() {
    holding = false;
    waitForScrollEnd();
  }

  track.addEventListener('scroll', waitForScrollEnd);
  track.addEventListener('scrollend', finishBrowsing);

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  }).observe(track);

  toggle.addEventListener('click', () => {
    playing = !playing;
    if (!playing) {
      remainder = 0;
      // Stop any smooth scrolling that's still in progress.
      track.scrollTo({ left: track.scrollLeft, behavior: scrollBehavior });
    }
    updatePlayback();

    try {
      if (playing) sessionStorage.removeItem(PAUSE_KEY);
      else sessionStorage.setItem(PAUSE_KEY, 'true');
    } catch {
      // Keep the choice in memory for this page.
    }
  });
  track.addEventListener(
    'wheel',
    (event) => {
      if (event.deltaX || event.shiftKey) browse();
    },
    { passive: true },
  );

  return { browse, grab, release };
}

/** Touchscreens scroll natively. Let mouse users pull the strip too. */
function enableDragging(track, playback) {
  track.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    playback.grab();
    track.setPointerCapture(event.pointerId);
    track.addEventListener('lostpointercapture', playback.release, { once: true });
    if (event.pointerType !== 'mouse') return;

    let previousX = event.clientX;
    function drag(move) {
      track.scrollLeft += previousX - move.clientX;
      previousX = move.clientX;
    }
    track.addEventListener('pointermove', drag);
    track.addEventListener(
      'lostpointercapture',
      () => track.removeEventListener('pointermove', drag),
      { once: true },
    );
  });
}
