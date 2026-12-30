/** The stickers on the closing shutter. Links with an empty address are skipped. */

import { profile } from './profile.js';

const { links } = profile;

export const footerLinks = [
  { label: 'Bento House', sticker: 'assets/stickers/roblox-studio.svg', url: links.bentoHouse },
  { label: 'Roblox group', sticker: 'assets/stickers/onigiri-friends.svg', url: links.robloxGroup },
  { label: 'Resume', sticker: 'assets/stickers/document.svg', url: links.resume },
  { label: 'GitHub', sticker: 'assets/stickers/code-window.svg', url: links.github },
  { label: 'Email', sticker: 'assets/stickers/envelope.svg', url: links.email },
];
