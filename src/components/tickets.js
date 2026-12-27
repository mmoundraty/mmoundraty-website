/** The order tickets in the Experience section, one per job. */

import { html } from '../utils/html.js';

function ticket({ role, place, dates, isCurrent, highlights }) {
  return html`
    <li class="ticket ink-box">
      <img class="clothespin" src="assets/ui/clothespin.svg" alt="" />
      ${isCurrent ? html`<b class="ticket__badge">Now</b>` : ''}
      <p class="ticket__dates">${dates}</p>
      <h3 class="ticket__role">${role}</h3>
      <p class="ticket__place">${place}</p>
      <ul>
        ${highlights.map((highlight) => html`<li class="ticket__highlight">${highlight}</li>`)}
      </ul>
    </li>
  `;
}

export function renderTickets(list, jobs) {
  list.innerHTML = html`${jobs.map(ticket)}`;
}
