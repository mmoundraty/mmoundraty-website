/** The bio and facts next to the portrait. */

import { find } from '../utils/dom.js';
import { html } from '../utils/html.js';
import { detailRows } from './detail-list.js';

export function renderAbout(section, { bio, facts }) {
  find('.about__bio', section).innerHTML = html`${bio.map(
    (paragraph) => html`<p>${paragraph}</p>`,
  )}`;
  find('.about__facts', section).innerHTML = detailRows(facts);
}
