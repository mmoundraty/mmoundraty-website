/**
 * Who you are: the words on the shutter and door sign, the About section, and
 * the addresses that buttons around the page point to.
 */

const email = 'mmoundraty@ucsd.edu';

export const profile = {
  /** Painted on the shutter. The lettering resizes itself to fit. */
  name: 'Mitchell Moundraty',
  role: 'Software Engineer',
  school: 'Computer science at UC San Diego',

  /** Japanese for "games and software workshop". */
  tagline: 'ゲームとソフトの工房',

  /** `false` turns the door sign around to "Fully booked". */
  isOpenForWork: true,

  email,

  /** Leave an address empty to hide the buttons that use it. */
  links: {
    resume: 'assets/mitchell-moundraty-resume.pdf',
    github: 'https://github.com/mmoundraty',
    bentoHouse: 'https://www.roblox.com/games/110686994398316/Bento-House',
    robloxGroup: 'https://www.roblox.com/communities/1014773974',
    email: `mailto:${email}`,
  },

  /** One string per paragraph. */
  bio: [
    "I'm a computer science student at UC San Diego. I build games and the systems behind them, from a Roblox restaurant to a wand detector that runs its AI on a phone instead of in the cloud.",
  ],

  facts: [
    { label: 'Studying', value: 'B.S. Computer Science' },
    { label: 'School', value: 'UC San Diego' },
    { label: 'Graduating', value: 'Expected March 2027' },
    { label: 'Based in', value: 'San Diego, CA' },
  ],
};
