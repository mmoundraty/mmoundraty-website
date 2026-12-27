/** The stickers on the closing shutter. */

import { html } from '../utils/html.js';

const NEW_TAB = html`target="_blank" rel="noopener"`;

function footerLink({ label, sticker, url }) {
  const opensEmailApp = url.startsWith('mailto:');

  return html`
    <a class="footer-link" href="${url}" ${opensEmailApp ? '' : NEW_TAB}>
      <img class="footer-link__sticker" src="${sticker}" alt="" width="80" height="80" />
      <span class="footer-link__label">${label}</span>
    </a>
  `;
}

export function renderFooterLinks(container, links) {
  const usableLinks = links.filter(({ url }) => url);
  container.innerHTML = html`${usableLinks.map(footerLink)}`;
}
