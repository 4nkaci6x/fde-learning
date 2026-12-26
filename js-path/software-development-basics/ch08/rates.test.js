import test from 'node:test';
import assert from 'node:assert/strict';
import { shippingCents } from './rates.js';

test('a weight of 10 costs 1200', () => {
  assert.equal(shippingCents('10'), 1200);
});

test('a weight of 50 costs 1200', () => {
  assert.equal(shippingCents('50'), 1200);
});

test('a weight of 51 costs 4500', () => {
  assert.equal(shippingCents('51'), 4500);
});

test('a weight of 500 costs 4500', () => {
  assert.equal(shippingCents('500'), 4500);
});

test('a weight of 501 costs 18000', () => {
  assert.equal(shippingCents('501'), 18000);
});

test('a blank weight is refused', () => {
  assert.throws(() => shippingCents(''), /weight/);
});

test('a multiple blank weight is refused', () => {
  assert.throws(() => shippingCents('   '), /weight/);
});

test('a non-numeric weight is refused', () => {
  assert.throws(() => shippingCents('abc'), /weight/);
});

test('a negative weight is refused', () => {
  assert.throws(() => shippingCents('-5'), /weight/);
});

test('a zero weight is refused', () => {
  assert.throws(() => shippingCents('0'), /weight/);
});
