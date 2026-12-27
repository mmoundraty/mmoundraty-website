import { profile } from '../profile.js';

const folder = 'assets/projects/bento-house';

/** @type {import('./index.js').Project} */
export const bentoHouse = {
  id: 'bento-house',
  name: 'Bento House',
  summary: 'Cook, pack and serve bento in your own Japanese restaurant.',
  sticker: 'assets/stickers/shop.svg',
  icon: `${folder}/icon.svg`,

  features: [
    {
      name: 'Cook to order',
      description:
        "Chop, grill and fry at stations around the kitchen. The rice cooker calls out when it's ready.",
      icon: `${folder}/feature-cook.svg`,
      picture: {
        src: `${folder}/kitchen.webp`,
        alt: 'The Bento House kitchen, with the chef behind a long counter',
        caption: 'The kitchen',
      },
    },
    {
      name: 'Pack and serve',
      description: "Take a customer's order, build the bento box and hand it over to earn money.",
      icon: `${folder}/feature-serve.svg`,
      picture: {
        src: `${folder}/taking-an-order.webp`,
        alt: 'A customer at the counter with a speech bubble: I told my friends about your shop!',
        caption: 'Taking an order',
      },
    },
    {
      name: 'Upgrade your gear',
      description: 'Better gear holds more, cooks faster and keeps food perfect for longer.',
      icon: `${folder}/feature-upgrade.svg`,
      picture: {
        src: `${folder}/grill-upgrade.webp`,
        alt: 'A small konro grill turning into a long binchotan grill',
        caption: 'Konro grill to binchotan grill',
        isDrawing: true,
      },
    },
    {
      name: 'Grow the shop',
      description: 'Unlock recipes, hire staff and decorate, all from one hand-drawn cookbook.',
      icon: `${folder}/feature-grow.svg`,
      picture: {
        src: `${folder}/cookbook-menu.webp`,
        alt: 'An open cookbook. Kitchen gear on the left page, grill upgrade stats on the right',
        caption: 'The cookbook menu',
      },
    },
    {
      name: 'Open for business',
      description:
        'Even the loading screen is part of the shop: its own shutter, with a door sign.',
      icon: `${folder}/feature-open.svg`,
      picture: {
        src: `${folder}/loading-screen.webp`,
        alt: 'A teal and red roller shutter with Bento House painted on it and a wooden sign',
        caption: 'The loading screen',
      },
    },
  ],

  facts: [
    { label: 'Type', value: 'Restaurant builder' },
    { label: 'Where', value: 'Roblox' },
    { label: 'On now', value: 'Xmas update' },
  ],

  links: [{ text: 'Play on Roblox', url: profile.links.bentoHouse }],
};
