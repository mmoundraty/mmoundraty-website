/**
 * The six dishes in the bento box. Each one is a kind of work, what was done with
 * it and the tools it took. The first dish gets the big compartment; the rest fill
 * the small ones from top right to bottom right.
 *
 * @typedef {object} Skill
 * @property {string} id
 * @property {string} name
 * @property {string} [shortName]  Used inside the box when the full name is too long.
 * @property {string} dish         Picture that fills the compartment.
 * @property {string[]} tools
 * @property {string} proof        What was done with them. Kept for later, not shown on the page.
 * @property {{ text: string, url: string }[]} links  Where to see it on this page. The dish leads to the first one.
 */

/** @type {Skill[]} */
export const skills = [
  {
    id: 'roblox',
    name: 'Roblox games',
    dish: 'assets/bento/onigiri.webp',
    tools: ['Lua', 'Roblox Studio'],
    proof:
      'My restaurant game, Bento House, has 74,000+ visits. I also teach kids to build their own games and run the Roblox club at UC San Diego.',
    links: [{ text: 'See Bento House', url: '#bento-house' }],
  },
  {
    id: 'embedded',
    name: 'Embedded systems',
    shortName: 'Embedded',
    dish: 'assets/bento/octopus.webp',
    tools: ['Python', 'Flask', 'MQTT', 'Arduino'],
    proof:
      'At the Qualcomm Multiverse Hackathon, I built the pipeline that carries spells from a phone to the hardware, and a dashboard that shows them live.',
    links: [{ text: 'See spell detection', url: '#spell-detection' }],
  },
  {
    id: 'systems',
    name: 'Systems programming',
    shortName: 'Systems',
    dish: 'assets/bento/katsu.webp',
    tools: ['C', 'C++', 'Java', 'ARM', 'CUDA', 'Linux', 'Shell scripts', 'Git'],
    proof:
      'My classes at UC San Diego covered operating systems in C, data structures in C++, computer architecture in ARM and parallel programming in CUDA.',
    links: [],
  },
  {
    id: 'learning',
    name: 'Machine learning',
    shortName: 'ML',
    dish: 'assets/bento/broccoli.webp',
    tools: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy'],
    proof:
      'At the SDSC summer institute, I helped people through hands-on labs in AI and parallel computing.',
    links: [{ text: 'See my experience', url: '#experience' }],
  },
  {
    id: 'web',
    name: 'Web apps',
    dish: 'assets/bento/egg.webp',
    tools: ['JavaScript', 'HTML', 'CSS'],
    proof:
      'I wrote the game loop, menus and cutscenes for a browser card game in plain JavaScript, with no framework.',
    links: [{ text: 'See the card game', url: '#card-game' }],
  },
  {
    id: 'agentic',
    name: 'Agentic development',
    shortName: 'Agentic',
    dish: 'assets/bento/salmon.webp',
    tools: ['Claude Code', 'OpenAI Codex', 'GitHub Copilot', 'Cursor', 'MCP'],
    proof:
      'I used Claude Code to make a browser game with 340 automated tests and an app for learning Lao.',
    links: [
      { text: 'See Fix the Bug', url: '#fix-the-bug' },
      { text: 'See Lao Duolingo', url: '#lao-duolingo' },
    ],
  },
];
