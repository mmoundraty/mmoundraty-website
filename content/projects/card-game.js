const folder = 'assets/projects/card-game';

/** @type {import('./index.js').Project} */
export const cardGame = {
  id: 'card-game',
  name: 'Card game',
  summary: 'A browser card game where the other player is a bot.',
  sticker: 'assets/stickers/playing-cards.svg',
  icon: `${folder}/icon.svg`,

  features: [
    {
      name: 'The core loop',
      description: 'Turns, menus and cutscenes, written in plain JavaScript with no frameworks.',
      icon: `${folder}/feature-loop.svg`,
    },
    {
      name: 'A bot to beat',
      description: 'The opponent uses heuristics to decide its next move.',
      icon: `${folder}/feature-bot.svg`,
    },
    {
      name: 'Animated cards',
      description: 'A frame-based system runs the card transitions and visual effects.',
      icon: `${folder}/feature-animation.svg`,
    },
    {
      name: 'Everything in sync',
      description: 'Central state management keeps each phase of the game in step.',
      icon: `${folder}/feature-state.svg`,
    },
  ],

  diagram: {
    src: `${folder}/diagram.svg`,
    alt: 'Drawing of a card game in a browser window, with a robot across the table',
  },

  facts: [
    { label: 'When', value: 'June 2025' },
    { label: 'My part', value: 'Game loop, menus, cutscenes' },
    { label: 'Built with', value: 'HTML, CSS, plain JavaScript' },
    { label: 'Team', value: 'Agile, on GitHub' },
  ],

  links: [
    {
      text: 'See the code',
      url: 'https://github.com/Team-Black-Hat-White-Hat/Card-Game-Project',
    },
  ],
};
