// Juniper's rules. No server and no page in here, so they are easy to test.

// Returns the dish with this id, or null
export function findDish(menu, id) {
  for (const dish of menu) {
    if (dish.id === id) {
      return dish;
    }
  }
  return null;
}

// Returns a message for the customer, or null if the order is fine
export function checkOrder(order, menu) {
  if (typeof order.customer !== 'string' || order.customer.trim() === '') {
    return 'Please give a name for the order.';
  }
  if (findDish(menu, order.dish_id) === null) {
    return "That dish isn't on the menu.";
  }
  if (
    !Number.isInteger(order.quantity) ||
    order.quantity < 1 ||
    order.quantity > 20
  ) {
    return 'Quantity must be a whole number from 1 to 20.';
  }
  if (!Number.isInteger(order.tip_cents) || order.tip_cents < 0) {
    return 'Tip must be 0 or more, in whole cents.';
  }
  return null;
}

// Price times quantity, plus the tip. Everything is in cents.
export function orderTotalCents(dish, quantity, tipCents) {
  return dish.price_cents * quantity + tipCents;
}

// Minutes until a new order is ready: 15, plus 3 for every item still to be made.
export function pickupMinutes(orders) {
  let items = 0;

  for (const order of orders) {
    if (order.done) {
      continue;
    }
    items += order.quantity;
  }
  return 15 + items * 3;
}
