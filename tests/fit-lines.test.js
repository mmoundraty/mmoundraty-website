import assert from 'node:assert/strict';
import { test } from 'node:test';

import { fitLines, lineBreakOptions } from '../src/utils/fit-lines.js';

/** Stands in for the browser: every letter is half as wide as the font size. */
const measure = (text) => text.length * 0.5;

test('lists every way to break words into lines, fewest lines first', () => {
  assert.deepEqual(lineBreakOptions(['a', 'b', 'c']), [
    [['a', 'b', 'c']],
    [['a', 'b'], ['c']],
    [['a'], ['b', 'c']],
    [['a'], ['b'], ['c']],
  ]);
});

test('keeps the words on one line when the box is wide', () => {
  const { lines } = fitLines({ words: ['Ada', 'Lovelace'], measure, width: 900, height: 120 });

  assert.deepEqual(lines, ['Ada Lovelace']);
});

test('stacks the words when that makes them much larger', () => {
  const { lines } = fitLines({ words: ['Ada', 'Lovelace'], measure, width: 300, height: 300 });

  assert.deepEqual(lines, ['Ada', 'Lovelace']);
});

test('always stays inside the box', () => {
  const words = ['Mitchell', 'Moundraty'];

  for (const width of [200, 350, 640, 900, 1200]) {
    for (const height of [80, 140, 260]) {
      const { lines, fontSize, lineHeight } = fitLines({ words, measure, width, height });
      const widestLine = Math.max(...lines.map(measure)) * fontSize;

      assert.ok(widestLine <= width, `too wide for ${width}x${height}`);
      assert.ok(lines.length * lineHeight * fontSize <= height, `too tall for ${width}x${height}`);
    }
  }
});
