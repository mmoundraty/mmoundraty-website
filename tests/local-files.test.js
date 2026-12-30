/** A wrong file name shows up as a missing picture or a blank page. Catch it here instead. */

import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { test } from 'node:test';

import { footerLinks } from '../content/footer-links.js';
import { photos } from '../content/photos.js';
import { profile } from '../content/profile.js';
import { categories } from '../content/projects/index.js';
import { skills } from '../content/skills.js';

const ROOT = join(import.meta.dirname, '..');

async function readFilesIn(folder, extension) {
  const names = await readdir(join(ROOT, folder), { recursive: true });
  const paths = names.filter((name) => name.endsWith(extension)).map((name) => join(folder, name));
  return Promise.all(
    paths.map(async (path) => ({ path, text: await readFile(join(ROOT, path), 'utf8') })),
  );
}

function assertExists(path, usedBy) {
  assert.ok(existsSync(join(ROOT, path)), `${usedBy} points to ${path}, which does not exist`);
}

test('pictures and documents named in the content exist', () => {
  const content = JSON.stringify({ footerLinks, photos, profile, categories, skills });

  for (const [path] of content.matchAll(/assets\/[^"]+/g)) assertExists(path, 'content');
});

test('files used in HTML exist', async () => {
  const pages = [
    { path: 'index.html', text: await readFile(join(ROOT, 'index.html'), 'utf8') },
    ...(await readFilesIn('src', '.js')),
  ];

  for (const { path, text } of pages) {
    for (const [, url] of text.matchAll(/\b(?:src|href)="([^"$]+)"/g)) {
      const isLocalFile = !/^(https:|mailto:|#)/.test(url);
      if (isLocalFile) assertExists(url, path);
    }
  }
});

test('files used in stylesheets exist', async () => {
  for (const { path, text } of await readFilesIn('styles', '.css')) {
    for (const [, url] of text.matchAll(/url\('([^']+)'\)/g)) {
      assertExists(join(dirname(path), url), path);
    }
  }
});

test('imported modules exist', async () => {
  const modules = [...(await readFilesIn('src', '.js')), ...(await readFilesIn('content', '.js'))];

  for (const { path, text } of modules) {
    for (const [, url] of text.matchAll(/\bfrom '(\.[^']+)'/g)) {
      assertExists(join(dirname(path), url), path);
    }
  }
});
