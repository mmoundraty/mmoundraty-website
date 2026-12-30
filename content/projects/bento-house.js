import { profile } from '../profile.js';

const folder = 'assets/projects/bento-house';

/** @type {import('./index.js').Project} */
export const bentoHouse = {
  id: 'bento-house',
  name: 'Bento House',
  summary: 'Cook, pack and serve bento in your own Japanese restaurant.',
  icon: `${folder}/icon.svg`,

  description:
    'A restaurant builder on Roblox. Players cook to order, pack each bento box and spend what they earn on recipes, staff and better gear.',

  pictures: [
    {
      src: `${folder}/your-own-restaurant.webp`,
      alt: 'A chef in a Santa hat holding a bento box outside a snowy shop, under the words: Your own restaurant!',
      caption: 'The Xmas update',
    },
    {
      src: `${folder}/loading-screen.webp`,
      alt: 'A teal and red roller shutter with Bento House painted on it and a wooden sign',
      caption: 'The loading screen',
    },
    {
      src: `${folder}/cookbook-menu.webp`,
      alt: 'An open cookbook. Kitchen gear on the left page, grill upgrade stats on the right',
      caption: 'The cookbook menu',
    },
    {
      src: `${folder}/chopping.webp`,
      alt: 'A knife beside raw chicken on a cutting board, with a line that shows where to chop',
      caption: 'Chopping ingredients',
    },
    {
      src: `${folder}/kitchen.webp`,
      alt: 'The chef behind the counter of a warm wooden kitchen, with an order for a vegetarian bento on screen',
      caption: 'The kitchen',
    },
  ],

  // From the game's Roblox page on December 29, 2026.
  facts: [
    { label: 'Visits', value: '74,000+' },
    { label: 'Favorites', value: '1,900' },
    { label: 'Rating', value: '94% positive' },
    { label: 'Built with', value: 'Lua, Roblox Studio' },
  ],

  links: [{ text: 'Play on Roblox', url: profile.links.bentoHouse }],
};
