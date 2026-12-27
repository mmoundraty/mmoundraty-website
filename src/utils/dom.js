/** Short names for the two lookups every component needs. */

/** The first element that matches, or null. */
export function find(selector, parent = document) {
  return parent.querySelector(selector);
}

/** Every element that matches, as a real array. */
export function findAll(selector, parent = document) {
  return [...parent.querySelectorAll(selector)];
}
