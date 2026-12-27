/**
 * Copies the profile into the elements that ask for it.
 *
 *   data-text="name"    shows profile.name
 *   data-link="resume"  points to profile.links.resume, or is removed if that is empty
 */

import { findAll } from '../utils/dom.js';

export function renderProfileText(page, profile) {
  for (const element of findAll('[data-text]', page)) {
    element.textContent = profile[element.dataset.text];
  }

  for (const link of findAll('[data-link]', page)) {
    const url = profile.links[link.dataset.link];
    if (url) {
      link.href = url;
    } else {
      link.remove();
    }
  }
}
