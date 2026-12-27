/** Rows of "label ..... value", like the stats in the game's cookbook. */

import { html } from '../utils/html.js';

/** @param {{ label: string, value: string }[]} details  Goes inside a `<dl class="detail-list">`. */
export function detailRows(details) {
  return html`${details.map(
    ({ label, value }) => html`
      <div class="detail-list__row">
        <dt class="detail-list__label">${label}</dt>
        <dd class="detail-list__value">${value}</dd>
      </div>
    `,
  )}`;
}
