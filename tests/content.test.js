/** Catches the mistakes that are easy to make while editing the content folder. */

import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { projects } from '../content/projects/index.js';
import { skills } from '../content/skills.js';

const LOWERCASE_WITH_DASHES = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function assertUsableIds(items) {
  const ids = items.map(({ id }) => id);

  ids.forEach((id) => assert.match(id, LOWERCASE_WITH_DASHES));
  assert.equal(new Set(ids).size, ids.length, 'two items share an id');
}

test('projects and skills have unique, link-friendly ids', () => {
  assertUsableIds(projects);
  assertUsableIds(skills);
});

for (const { name, features, diagram, links } of projects) {
  describe(name, () => {
    const pictures = features.map(({ picture }) => picture).filter(Boolean);

    test('has a gallery or a diagram to show', () => {
      assert.ok(pictures.length > 0 || diagram, 'add a picture to a feature, or a diagram');
    });

    test('describes every picture for people who cannot see it', () => {
      for (const { src, alt } of [...pictures, diagram].filter(Boolean)) {
        assert.ok(alt, `${src} needs alt text`);
      }
    });

    test('captions every picture in its gallery', () => {
      for (const { src, caption } of pictures) assert.ok(caption, `${src} needs a caption`);
    });

    test('links to full web addresses', () => {
      assert.ok(links.length > 0, 'add at least one link');
      for (const { url } of links) assert.match(url, /^https:\/\//);
    });
  });
}
