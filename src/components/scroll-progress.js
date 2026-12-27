/** Move the onigiri along the header as the page scrolls. */

import { onScroll } from '../utils/on-scroll.js';

export function createScrollProgress(progressBar) {
  let scrollableDistance = 1;

  function update() {
    const progress = Math.min(Math.max(window.scrollY, 0) / scrollableDistance, 1);
    progressBar.style.setProperty('--progress', progress.toFixed(4));
  }

  function measure() {
    const pageHeight = document.documentElement.scrollHeight;
    scrollableDistance = Math.max(pageHeight - window.innerHeight, 1);
    update();
  }

  // The page grows and shrinks as projects are opened, not only when the window does.
  new ResizeObserver(measure).observe(document.body);
  window.addEventListener('resize', measure);
  onScroll(update);
}
