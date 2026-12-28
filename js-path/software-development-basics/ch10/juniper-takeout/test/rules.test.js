import test from 'node:test';
import assert from 'node:assert/strict';
import { checkOrder, findDish, orderTotalCents } from '../rules.js';

const menu = [
  { id: 1, name: 'Burger', price_cents: 1200 },
  { id: 2, name: 'Fries', price_cents: 450 }
];

test('findDish finds a dish by its id', () => {
  assert.equal(findDish(menu, 2).name, 'Fries');
});

test('checkOrder accepts a good order', () => {
  const order = { customer: 'Sam', dish_id: 1, quantity: 2, tip_cents: 500 };
  assert.equal(checkOrder(order, menu), null);
});

test('checkOrder needs a name', () => {
  const order = { customer: ' ', dish_id: 1, quantity: 2, tip_cents: 0 };
  assert.equal(checkOrder(order, menu), 'Please give a name for the order.');
});

test('checkOrder refuses a quantity of 0', () => {
  const order = { customer: 'Sam', dish_id: 1, quantity: 0, tip_cents: 0 };
  assert.equal(
    checkOrder(order, menu),
    'Quantity must be a whole number from 1 to 20.'
  );
});

test('orderTotalCents adds the tip', () => {
  assert.equal(orderTotalCents(menu[0], 2, 500), 2900);
});

test('checkOrder refuses a negative tip', () => {
  const order = { customer: 'Sam', dish_id: 1, quantity: 2, tip_cents: -500 };
  assert.equal(
    checkOrder(order, menu),
    'Tip must be 0 or more, in whole cents.'
  );
});

test('checkOrder refuses a non-numeric tip', () => {
  const order = { customer: 'Sam', dish_id: 1, quantity: 2, tip_cents: '500' };
  assert.equal(
    checkOrder(order, menu),
    'Tip must be 0 or more, in whole cents.'
  );
});
