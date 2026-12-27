/**
 * Safe HTML templates.
 *
 * `html` is a template tag that escapes every value placed inside it, so text
 * from the content files can never be read as markup. Nested `html` templates,
 * and arrays of them, are kept as they are. Null and undefined add nothing.
 *
 *   element.innerHTML = html`<ul>${items.map((item) => html`<li>${item}</li>`)}</ul>`;
 */

const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Markup that is already escaped, so `html` knows to leave it alone. */
class SafeHtml {
  constructor(markup) {
    this.markup = markup;
  }

  toString() {
    return this.markup;
  }
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (character) => ENTITIES[character]);
}

function renderValue(value) {
  if (value === null || value === undefined) return '';
  if (Array.isArray(value)) return value.map(renderValue).join('');
  if (value instanceof SafeHtml) return value.markup;
  return escapeHtml(value);
}

export function html(strings, ...values) {
  const markup = strings.reduce(
    (result, string, index) => result + renderValue(values[index - 1]) + string,
  );
  return new SafeHtml(markup);
}
