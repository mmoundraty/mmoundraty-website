const folder = 'assets/projects/fix-the-bug';

/** @type {import('./index.js').Project} */
export const fixTheBug = {
  id: 'fix-the-bug',
  name: 'Fix the Bug',
  summary: 'Scrub broken code clean and build a company that fixes itself.',
  icon: `${folder}/icon.svg`,

  description:
    'A satisfying browser game set inside a code editor. Players drag the rust off broken code, solve fifteen kinds of bug as puzzles and hire simulated AI agents.',

  pictures: [
    {
      src: `${folder}/scrubbing.webp`,
      alt: 'A code editor where the words Fix the Bug are half cleaned of orange rust',
      caption: 'The first job',
    },
    {
      src: `${folder}/memory-leak.webp`,
      alt: 'Water tanks joined by leaking pipes, beside a gauge that shows 2.55 GB',
      caption: 'Fixing a memory leak',
    },
    {
      src: `${folder}/team.webp`,
      alt: 'The team screen, with a card for each robot and the details of a debugging agent',
      caption: 'The team',
    },
    {
      src: `${folder}/data-center.webp`,
      alt: 'A large office at night, with rows of robots at desks and tall server racks',
      caption: 'The data center',
    },
  ],

  facts: [
    { label: 'Made with', value: 'Claude Code' },
    { label: 'Built with', value: 'Next.js, React, PostgreSQL' },
    { label: 'Made for', value: 'Computer science students' },
    { label: 'When', value: 'December 2026' },
  ],

  links: [
    { text: 'Demo soon' },
    { text: 'See the code', url: 'https://github.com/mmoundraty/Fix-The-Bug' },
  ],
};
