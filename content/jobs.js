/**
 * The tickets in the Experience section, in the order they hang on the rail.
 *
 * @typedef {object} Job
 * @property {string} role
 * @property {string} place
 * @property {string} dates
 * @property {boolean} [isCurrent]  Adds the red "Now" badge.
 * @property {string[]} highlights  One sentence each. Two fit a ticket best.
 */

/** @type {Job[]} */
export const jobs = [
  {
    role: 'Student volunteer intern',
    place: 'SDSC HPC & Data Science Summer Institute',
    dates: 'Jul to Aug 2026',
    highlights: [
      'Helped participants through Linux, Python, Git and Jupyter labs on parallel computing and AI.',
      'Reviewed the training ahead of time and worked with SDSC instructors and researchers to keep supercomputing tutorials on track.',
    ],
  },
  {
    role: 'Computer science instructor',
    place: 'Ember Coding Lab',
    dates: 'Oct 2026 to now',
    isCurrent: true,
    highlights: [
      'Teach small groups of kids aged 6 to 12 to code by building their own games in Roblox Studio, Lua and Python.',
      'Adjust the pace to each student, so they learn to debug and finish projects on their own.',
    ],
  },
  {
    role: 'President and founder',
    place: 'Roblox + RBXDev at UC San Diego',
    dates: 'Jul 2025 to now',
    isCurrent: true,
    highlights: [
      'Plan and host workshops, courses and game jams that bring new developers into Roblox Studio.',
      'Meet monthly with Roblox staff and chapter leads from other universities to trade ideas and pass on feedback.',
    ],
  },
];
