/** Fit the painted name and line up the red stripe with the shutter's slats. */

import { find } from '../utils/dom.js';
import { paintName } from './painted-name.js';
import { createShutter } from './shutter.js';

export function createHero(hero, { name }) {
  createShutter(hero);
  const surface = find('.shutter__surface', hero);
  const painting = find('.shutter__painting', hero);
  const heading = find('.shutter__name', hero);
  const band = find('.shutter__band', hero);

  function layOut() {
    // Leave the bottom slats unpainted so no lettering peeks out when open.
    const bottomSlats = parseFloat(getComputedStyle(surface).paddingBottom);
    const verticalPadding = 18;
    // On phones the sign hangs below the stripe instead of beside the name.
    const otherContent = painting.offsetHeight - heading.offsetHeight;
    const height = surface.clientHeight - bottomSlats - otherContent - verticalPadding;
    paintName(heading, name, height);

    const stripeTop = band.getBoundingClientRect().top - surface.getBoundingClientRect().top;
    surface.style.setProperty('--stripe-top', `${stripeTop}px`);
  }

  new ResizeObserver(layOut).observe(hero);

  // The name was measured in a fallback font if the web font was still loading.
  document.fonts.ready.then(layOut);
}
