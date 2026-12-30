const folder = 'assets/projects/lao-duolingo';

/** @type {import('./index.js').Project} */
export const laoDuolingo = {
  id: 'lao-duolingo',
  name: 'Lao Duolingo',
  summary: 'Learn to read, write, hear and speak Lao. Inspired by Duolingo.',
  icon: `${folder}/icon.svg`,

  description:
    'Short lessons that go from saying hello to reading picture books. The app checks handwriting stroke by stroke and plays recordings of native speakers.',

  pictures: [
    {
      src: `${folder}/lessons.webp`,
      alt: 'Two app screens: the lesson path, and an elephant cheering a finished lesson',
      caption: 'The lesson path',
    },
    {
      src: `${folder}/writing.webp`,
      alt: 'The same Lao letter traced twice: red for the wrong direction, green for the right one',
      caption: 'Wrong direction, then right',
    },
    {
      src: `${folder}/listening.webp`,
      alt: 'Two app screens: a listening exercise, and a speaking exercise with a microphone button',
      caption: 'Listening and speaking',
    },
    {
      src: `${folder}/sentences.webp`,
      alt: 'Two app screens: a Lao sentence made from word tiles, and pairs of words to match',
      caption: 'Word tiles and matching pairs',
    },
  ],

  facts: [
    { label: 'Made with', value: 'Claude Code' },
    { label: 'Built with', value: 'React Native, Expo, TypeScript' },
    { label: 'Made for', value: 'New and heritage speakers' },
    { label: 'When', value: 'December 2026' },
  ],

  links: [{ text: 'Demo soon' }, { text: 'Code soon' }],
};
