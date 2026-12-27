/** Whether things should move, or simply change. */

/** True when the viewer has asked their device for less motion. */
export const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The `behavior` to use for every scroll the page starts itself. */
export const scrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';
