// Keeps the orders in memory. They reset when the server restarts.

export const menu = [
  { id: 1, name: "Burger", price_cents: 1200 },
  { id: 2, name: "Fries", price_cents: 450 },
  { id: 3, name: "Lemonade", price_cents: 325 },
];

const orders = [
  { id: 1, customer: "Maya", dish: "Burger", quantity: 2, total_cents: 2400, done: true },
  { id: 2, customer: "Leo", dish: "Fries", quantity: 1, total_cents: 450, done: false },
  { id: 3, customer: "Nina", dish: "Lemonade", quantity: 3, total_cents: 975, done: false },
];

// Every order, finished ones too
export function listOrders() {
  return orders;
}

export function addOrder(order) {
  const saved = { id: orders.length + 1, ...order, done: false };
  orders.push(saved);
  return saved;
}
