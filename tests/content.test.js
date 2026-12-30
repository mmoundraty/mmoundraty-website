/** Catches the mistakes that are easy to make while editing the content folder. */

import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { categories } from '../content/projects/index.js';
import { skills } from '../content/skills.js';

const projects = categories.flatMap((category) => category.projects);

const LOWERCASE_WITH_DASHES = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function assertUsableIds(items) {
  const ids = items.map(({ id }) => id);

  ids.forEach((id) => assert.match(id, LOWERCASE_WITH_DASHES));
  assert.equal(new Set(ids).size, ids.length, 'two items share an id');
}

test('projects, categories and skills have unique, link-friendly ids', () => {
  assertUsableIds([...categories, ...projects]);
  assertUsableIds(skills);
});

test('skills link to projects or sections that are on the page', () => {
  const targets = [...projects.map(({ id }) => `#${id}`), '#experience'];
  for (const { links } of skills) {
    for (const { url } of links) assert.ok(targets.includes(url), `${url} goes nowhere`);
  }
});

for (const { name, description, pictures, facts, links } of projects) {
  describe(name, () => {
    test('has a description, facts and at least one picture', () => {
      assert.ok(description, 'add a description');
      assert.ok(facts.length > 0, 'add a fact, such as your part');
      assert.ok(pictures.length > 0, 'add a picture');
    });

    test('describes and captions every picture', () => {
      for (const { src, alt, caption } of pictures) {
        assert.ok(alt, `${src} needs alt text`);
        assert.ok(caption, `${src} needs a caption`);
      }
    });

    test('links to full web addresses, or shows a placeholder', () => {
      assert.ok(links.length > 0, 'add at least one link');
      for (const { text, url } of links) {
        assert.ok(text, 'a button needs text');
        if (url !== undefined) assert.match(url, /^https:\/\//);
      }
    });
  });
}
