/** The wooden sign on the shutter: open for work, or not right now. */

import { html } from '../utils/html.js';

const OPEN = { japanese: '営業中', english: 'Open for work' };
const CLOSED = { japanese: '準備中', english: 'Fully booked' };

export function renderDoorSign(board, isOpenForWork) {
  const { japanese, english } = isOpenForWork ? OPEN : CLOSED;

  board.innerHTML = html`
    <b class="door-sign__japanese" lang="ja">${japanese}</b>
    <span class="door-sign__english">${english}</span>
  `;
}
