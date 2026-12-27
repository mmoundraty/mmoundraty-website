import assert from 'node:assert/strict';
import { test } from 'node:test';

import { html } from '../src/utils/html.js';

test('escapes text, so content can never be read as markup', () => {
  const markup = html`<p>${`<b>Fish & "chips"</b>`}</p>`;

  assert.equal(String(markup), '<p>&lt;b&gt;Fish &amp; &quot;chips&quot;&lt;/b&gt;</p>');
});

test('keeps nested templates and lists of them as markup', () => {
  const items = ['rice', 'egg'];
  const markup = html`<p>${items.map((item) => html`<b>${item}</b>`)}</p>`;

  assert.equal(String(markup), '<p><b>rice</b><b>egg</b></p>');
});

test('leaves out null and undefined', () => {
  assert.equal(String(html`<b>${null}${undefined}</b>`), '<b></b>');
});

test('writes booleans and zero as text, for attributes like aria-pressed', () => {
  assert.equal(String(html`<b aria-pressed="${false}">${0}</b>`), '<b aria-pressed="false">0</b>');
});
