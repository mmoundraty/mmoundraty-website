import assert from 'node:assert/strict';
import { test } from 'node:test';

import { closestPhoto, distanceToPhoto } from '../src/utils/photo-positions.js';

const positions = [20, 150, 330];
const loopWidth = 400;

test('follows the nearest center when photos have different widths', () => {
  assert.equal(closestPhoto(positions, 80, loopWidth), 0);
  assert.equal(closestPhoto(positions, 90, loopWidth), 1);
  assert.equal(closestPhoto(positions, 235, loopWidth), 1);
  assert.equal(closestPhoto(positions, 245, loopWidth), 2);
});

test('switches from the last dot to the first halfway between the two photos', () => {
  assert.equal(closestPhoto(positions, 370, loopWidth), 2);
  assert.equal(closestPhoto(positions, 380, loopWidth), 0);
});

test('takes the short way across the join in either direction', () => {
  assert.equal(distanceToPhoto(positions[0], positions[2], loopWidth), 90);
  assert.equal(distanceToPhoto(positions[2], positions[0], loopWidth), -90);
});
