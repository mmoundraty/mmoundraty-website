const folder = 'assets/projects/card-game';

/** @type {import('./index.js').Project} */
export const cardGame = {
  id: 'card-game',
  name: 'Card game',
  summary: 'A browser card game where the other player is a bot.',
  icon: `${folder}/icon.svg`,

  description:
    'A team project with no frameworks. The bot picks its moves with heuristics, a frame-based system animates the cards and central state keeps every phase of the game in step.',

  pictures: [
    {
      src: `${folder}/diagram.svg`,
      alt: 'Drawing of a card game in a browser window, with a robot across the table',
      caption: 'You against the bot',
      isDrawing: true,
    },
  ],

  facts: [
    { label: 'My part', value: 'Game loop, menus, cutscenes' },
    { label: 'Built with', value: 'HTML, CSS, JavaScript' },
    { label: 'Team', value: 'Agile, on GitHub' },
    { label: 'When', value: 'June 2025' },
  ],

  links: [
    { text: 'Watch the demo', url: 'https://www.youtube.com/watch?v=LmWFrdrsTsw' },
    {
      text: 'See the code',
      url: 'https://github.com/Team-Black-Hat-White-Hat/Card-Game-Project',
    },
  ],
};
