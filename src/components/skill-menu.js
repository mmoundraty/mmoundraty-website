/**
 * The skills, shown twice: as dishes in a bento box that lead to the work, and
 * as a menu that lists the tools.
 */

import { find } from '../utils/dom.js';
import { html } from '../utils/html.js';

/** A dish leads to its first link. One without links is only a picture. */
function compartment({ name, shortName, dish, links: [link] }) {
  const contents = html`
    <img class="bento-box__dish" src="${dish}" alt="" />
    <span class="bento-box__label">${shortName ?? name}</span>
  `;

  return link
    ? html`<a class="bento-box__compartment" href="${link.url}" aria-label="${name}: ${link.text}"
        >${contents}</a
      >`
    : html`<div class="bento-box__compartment">${contents}</div>`;
}

function menuItem({ name, tools }) {
  return html`
    <li class="skill">
      <b class="skill__name">${name}</b>
      <span class="skill__tools">${tools.join(', ')}</span>
    </li>
  `;
}

/**
 * @param {HTMLElement} section
 * @param {import('../../content/skills.js').Skill[]} skills
 */
export function renderSkillMenu(section, skills) {
  find('.bento-box', section).innerHTML = html`${skills.map(compartment)}`;
  find('.skill-list', section).innerHTML = html`${skills.map(menuItem)}`;
}
