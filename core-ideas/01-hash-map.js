const orders = [
  'Mocha',
  'Cold brew',
  'Mocha',
  'Oat latte',
  'Mocha',
  'Cold brew'
];

const ordersCount = new Map();

for (const order of orders) {
  ordersCount.set(order, (ordersCount.get(order) ?? 0) + 1);
}

console.log(ordersCount);
