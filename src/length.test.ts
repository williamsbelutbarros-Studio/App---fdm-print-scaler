import assert from 'node:assert/strict';
import test from 'node:test';
import { convertLength, formatLength } from './length.ts';

test('10 m and 1000 cm produce the same 100 mm model at 1:100', () => {
  assert.equal(convertLength(10, 'm', 'cm'), 1000);
  assert.equal(convertLength(10, 'm', 'mm') / 100, 100);
  assert.equal(convertLength(1000, 'cm', 'mm') / 100, 100);
});

test('switching units preserves a fractional physical measurement', () => {
  const centimeters = convertLength(1.23456789, 'm', 'cm');
  assert.equal(convertLength(centimeters, 'cm', 'm'), 1.23456789);
  assert.equal(convertLength(0.29, 'cm', 'mm'), 2.9);
  assert.equal(convertLength(2.9, 'mm', 'cm'), 0.29);
  assert.equal(convertLength(0, 'm', 'mm'), 0);
});

test('millimeter editing remains equivalent in either input unit', () => {
  assert.equal(convertLength(2500, 'mm', 'm'), 2.5);
  assert.equal(convertLength(2500, 'mm', 'cm'), 250);
});

test('percentage increases and reductions use the same physical dimensions', () => {
  assert.equal(convertLength(2, 'm', 'cm') * 1.5, 300);
  assert.equal(convertLength(200, 'cm', 'm') * 0.5, 1);
});

test('small model dimensions remain visible in meters', () => {
  assert.equal(formatLength(convertLength(1, 'mm', 'm')), '0,001');
  assert.equal(formatLength(10), '10,00');
});
