/**
 * The six compartments of the bento box. The first one is the big rice
 * compartment; the rest fill the small ones from top right to bottom right.
 *
 * @typedef {object} Skill
 * @property {string} id
 * @property {string} name
 * @property {string} [shortName]  Used inside the box when the full name is too long.
 * @property {string} food         Picture that fills the compartment.
 * @property {string[]} items
 */

/** @type {Skill[]} */
export const skills = [
  {
    id: 'languages',
    name: 'Languages',
    food: 'assets/foods/rice.svg',
    items: ['Python', 'Java', 'C', 'C++', 'Lua', 'JavaScript', 'ARM'],
  },
  {
    id: 'machine-learning',
    name: 'Machine learning',
    shortName: 'ML',
    food: 'assets/foods/katsu.svg',
    items: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy'],
  },
  {
    id: 'systems',
    name: 'Systems',
    food: 'assets/foods/shrimp.svg',
    items: ['CUDA', 'Linux', 'shell scripts', 'Git'],
  },
  {
    id: 'web-and-games',
    name: 'Web and games',
    shortName: 'Web, games',
    food: 'assets/foods/egg.svg',
    items: ['HTML', 'CSS', 'Roblox Studio'],
  },
  {
    id: 'edge-devices',
    name: 'Edge devices',
    shortName: 'Devices',
    food: 'assets/foods/octopus.svg',
    items: ['MQTT', 'Arduino'],
  },
  {
    id: 'ai-tools',
    name: 'AI tools',
    food: 'assets/foods/greens.svg',
    items: ['Claude Code', 'OpenAI Codex', 'GitHub Copilot', 'Cursor', 'MCP'],
  },
];
