/** Paints the name on the shutter as large as the space allows. */

import { fitLines } from '../utils/fit-lines.js';
import { html } from '../utils/html.js';

const PROBE_FONT_SIZE = 100;

/**
 * Returns a function that measures how wide a text is when set at 1px. It uses a
 * hidden element inside the heading, which goes away when the name is painted.
 */
function createTextMeasurer(heading) {
  const probe = document.createElement('span');
  probe.className = 'shutter__name-probe';
  probe.style.fontSize = `${PROBE_FONT_SIZE}px`;
  heading.append(probe);

  return (text) => {
    probe.textContent = text;
    return probe.offsetWidth / PROBE_FONT_SIZE;
  };
}

function innerWidth(element) {
  const { paddingLeft, paddingRight } = getComputedStyle(element);
  return element.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight);
}

export function paintName(heading, name, maxHeight) {
  const { lines, fontSize, lineHeight } = fitLines({
    words: name.trim().split(/\s+/),
    measure: createTextMeasurer(heading),
    width: innerWidth(heading.parentElement),
    height: Math.max(1, maxHeight - parseFloat(getComputedStyle(heading).paddingBottom)),
  });

  heading.style.fontSize = `${fontSize}px`;
  heading.style.lineHeight = lineHeight;

  // The space between the lines keeps the name readable to screen readers.
  heading.innerHTML = html`${lines.map(
    (line) => html`<span class="shutter__name-line">${line}</span> `,
  )}`;
}
