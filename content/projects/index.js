/**
 * The cookbook: a tab for each category, in order, and the projects in it.
 *
 * To add a project, copy an existing project file, change it, and list it in a
 * category below. A category without projects shows a "coming soon" page.
 *
 * @typedef {object} Picture
 * @property {string} src
 * @property {string} alt           What it shows, for people who cannot see it.
 * @property {string} caption       Line under the picture.
 * @property {boolean} [isDrawing]  True for artwork on plain paper, not a photo.
 *
 * @typedef {object} Project
 * @property {string} id            Also the address of the project, as in /#bento-house.
 * @property {string} name
 * @property {string} summary       One line, for the list on the left page.
 * @property {string} icon          Drawing beside the name in the list.
 * @property {string} description   Two to four short sentences, for the right page.
 * @property {Picture[]} pictures   At least one. Two or more get arrows and dots.
 * @property {{ label: string, value: string }[]} facts  Three or four, such as your part and the tools.
 * @property {{ text: string, url?: string }[]} links  The first with a url is green.
 *                                  Without a url it is a placeholder that cannot be pressed.
 *
 * @typedef {object} Category
 * @property {string} id            Also an address, as in /#roblox-games. No project may share it.
 * @property {string} name
 * @property {string} shortName     Used on the tab when the screen is narrow.
 * @property {string} sticker       Small icon on the tab.
 * @property {Project[]} projects   The first one opens with the tab.
 */

import { bentoHouse } from './bento-house.js';
import { cardGame } from './card-game.js';
import { fixTheBug } from './fix-the-bug.js';
import { laoDuolingo } from './lao-duolingo.js';
import { spellDetection } from './spell-detection.js';

/** @type {Category[]} */
export const categories = [
  {
    id: 'web-apps',
    name: 'Web apps',
    shortName: 'Web',
    sticker: 'assets/stickers/code-window.svg',
    projects: [cardGame],
  },
  {
    id: 'embedded-systems',
    name: 'Embedded systems',
    shortName: 'Embedded',
    sticker: 'assets/projects/spell-detection/feature-hardware.svg',
    projects: [spellDetection],
  },
  {
    id: 'machine-learning',
    name: 'Machine learning',
    shortName: 'ML',
    sticker: 'assets/stickers/neural-network.svg',
    projects: [],
  },
  {
    id: 'agentic-development',
    name: 'Agentic development',
    shortName: 'Agentic',
    sticker: 'assets/projects/card-game/feature-bot.svg',
    projects: [fixTheBug, laoDuolingo],
  },
  {
    id: 'roblox-games',
    name: 'Roblox games',
    shortName: 'Roblox',
    sticker: 'assets/stickers/roblox-studio.svg',
    projects: [bentoHouse],
  },
];
