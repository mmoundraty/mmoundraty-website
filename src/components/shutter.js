/** Raise the door until just the bottom slats and handle show. */

import { find } from '../utils/dom.js';
import { prefersReducedMotion, scrollBehavior } from '../utils/motion.js';

const OPEN_DELAY_MS = 1200;
const DRAG_START_PX = 6;

export function createShutter(hero) {
  const surface = find('.shutter__surface', hero);
  const handle = find('.shutter__handle', hero);
  let timer;
  let drag;
  let dragged = false;

  function setOpen(open) {
    clearTimeout(timer);
    hero.classList.toggle('hero--open', open);
    surface.inert = open;
    handle.setAttribute('aria-expanded', open);
    handle.setAttribute('aria-label', open ? 'Pull the shutter down' : 'Roll the shutter up');
  }

  function openDoor() {
    setOpen(true);
  }

  function closeDoor() {
    if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: scrollBehavior });
    setOpen(false);
  }

  // Don't cover a bookmarked section or replay the entrance after a reload partway down.
  if (prefersReducedMotion || window.location.hash || window.scrollY > 0) {
    openDoor();
  } else {
    timer = setTimeout(openDoor, OPEN_DELAY_MS);
  }

  // Let keyboard users control the door once they focus the handle.
  hero.addEventListener('focusin', () => clearTimeout(timer));
  hero.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !hero.contains(event.relatedTarget)) openDoor();
  });

  handle.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    clearTimeout(timer);
    handle.setPointerCapture(event.pointerId);
    dragged = false;
    drag = {
      pointerId: event.pointerId,
      startY: event.clientY,
      // Grab the door where it is, even if it's still rolling.
      startOffset: hero.getBoundingClientRect().top + window.scrollY - hero.offsetTop,
    };
  });

  handle.addEventListener('pointermove', (event) => {
    if (event.pointerId !== drag?.pointerId) return;
    const distance = event.clientY - drag.startY;
    if (!dragged && Math.abs(distance) < DRAG_START_PX) return;

    dragged = true;
    hero.style.setProperty('--drag-y', `${drag.startOffset + distance}px`);
    hero.classList.add('hero--dragging');
  });

  function finishDrag(event) {
    if (event.pointerId !== drag?.pointerId) return;
    const distance = event.clientY - drag.startY;
    drag = null;
    hero.classList.remove('hero--dragging');
    hero.style.removeProperty('--drag-y');

    // A short tug or cancelled gesture returns to the previous position.
    if (!dragged || event.type !== 'pointerup') return;
    const threshold = Math.min(72, hero.clientHeight * 0.2);
    if (distance >= threshold) closeDoor();
    if (distance <= -threshold) openDoor();
  }

  handle.addEventListener('pointerup', finishDrag);
  handle.addEventListener('lostpointercapture', finishDrag);

  handle.addEventListener('click', (event) => {
    // A drag can also fire a click. Keyboard clicks have a detail of zero.
    if (dragged && event.detail > 0) return;
    if (surface.inert) closeDoor();
    else openDoor();
  });

  window.addEventListener('hashchange', openDoor);

  // Returning to the top when the handle is pulled should keep the door down.
  let previousY = window.scrollY;
  window.addEventListener(
    'scroll',
    () => {
      const movingDown = window.scrollY > previousY;
      previousY = window.scrollY;
      if (!surface.inert && movingDown && window.scrollY > handle.offsetHeight) openDoor();
    },
    { passive: true },
  );
}
