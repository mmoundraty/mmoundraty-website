import assert from 'node:assert/strict';
import { test } from 'node:test';

import { bookPages, pageAt } from '../src/utils/book-pages.js';

const pages = bookPages([
  { id: 'web', projects: [{ id: 'shop' }, { id: 'blog' }] },
  { id: 'ai', projects: [] },
  { id: 'games', projects: [{ id: 'chess' }] },
]);
const [shop, blog, ai] = pages;

test('gives every project a page, and empty categories a blank one', () => {
  assert.deepEqual(
    pages.map(({ id }) => id),
    ['shop', 'blog', 'ai', 'chess'],
  );
  assert.equal(ai.project, null);
});

test('finds pages by project or category address', () => {
  assert.equal(pageAt(pages, 'blog'), blog);
  assert.equal(pageAt(pages, 'web'), shop);
  assert.equal(pageAt(pages, 'ai'), ai);
  assert.equal(pageAt(pages, 'about'), undefined);
});
