/**
 * Every project in the book, in tab order.
 *
 * To add one, copy an existing project file, change it, and list it below.
 *
 * A project shows either a gallery or a single diagram:
 *   - give its features a `picture` each, and the book builds the gallery;
 *   - or give the project one `diagram`.
 *
 * @typedef {object} Picture
 * @property {string} src
 * @property {string} alt           What it shows, for people who cannot see it.
 * @property {string} [caption]     Line under the picture in a gallery.
 * @property {boolean} [isDrawing]  True for artwork on plain paper, not a photo.
 *
 * @typedef {object} Feature
 * @property {string} name
 * @property {string} description
 * @property {string} icon
 * @property {Picture} [picture]
 *
 * @typedef {object} Project
 * @property {string} id            Also the address of the project, as in /#bento-house.
 * @property {string} name
 * @property {string} summary
 * @property {string} sticker       Small icon on the tab.
 * @property {string} icon          Larger drawing beside the title.
 * @property {Feature[]} features
 * @property {Picture} [diagram]
 * @property {{ label: string, value: string }[]} facts
 * @property {{ text: string, url: string }[]} links  The first is the big green button.
 */

import { bentoHouse } from './bento-house.js';
import { cardGame } from './card-game.js';
import { spellDetection } from './spell-detection.js';

/** @type {Project[]} */
export const projects = [bentoHouse, spellDetection, cardGame];
