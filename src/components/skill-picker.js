/**
 * The skills, shown twice: as food in a bento box and as a checklist on the
 * order slip. Taking a skill out of one takes it out of the other.
 *
 * The checklist is the real control. The box is hidden from screen readers and
 * the Tab key, because it only repeats it.
 */

import { find, findAll } from '../utils/dom.js';
import { html } from '../utils/html.js';

const COMPARTMENT_COUNT = 6;

function compartment({ id, name, shortName, food }) {
  return html`
    <button class="bento-box__compartment" type="button" tabindex="-1" data-skill="${id}">
      <img class="bento-box__food" src="${food}" alt="" />
      <span class="bento-box__label">${shortName ?? name}</span>
    </button>
  `;
}

function checklistItem({ id, name, items }) {
  return html`
    <label class="skill-option">
      <input class="skill-option__input" type="checkbox" value="${id}" />
      <b class="skill-option__name">${name}</b>
      <small class="skill-option__items">${items.join(', ')}</small>
    </label>
  `;
}

/**
 * @param {HTMLElement} section
 * @param {import('../../content/skills.js').Skill[]} skills
 */
export function createSkillPicker(section, skills) {
  const bentoBox = find('.bento-box', section);
  const checklist = find('.skill-checklist', section);

  // Everything starts packed.
  const packed = new Set(skills.map(({ id }) => id));

  bentoBox.innerHTML = html`${skills.slice(0, COMPARTMENT_COUNT).map(compartment)}`;
  checklist.innerHTML = html`${skills.map(checklistItem)}`;

  function update() {
    for (const button of findAll('.bento-box__compartment', bentoBox)) {
      button.setAttribute('aria-pressed', packed.has(button.dataset.skill));
    }
    for (const { id } of skills) {
      find(`[value="${id}"]`, checklist).checked = packed.has(id);
    }
  }

  function toggle(id) {
    if (packed.has(id)) {
      packed.delete(id);
    } else {
      packed.add(id);
    }
    update();
  }

  bentoBox.addEventListener('click', (event) => {
    const button = event.target.closest('.bento-box__compartment');
    if (button) toggle(button.dataset.skill);
  });

  checklist.addEventListener('change', (event) => toggle(event.target.value));

  update();
}
