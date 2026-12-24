// Run once. Puts four of Tuesday's online orders into the app.
const base = 'http://localhost:3000';

const tuesday = [
  { customer: 'Maya', drinkId: 2, quantity: 1 },
  { customer: 'Leo', drinkId: 4, quantity: 2 },
  { customer: 'Nina', drinkId: 3, quantity: 1 },
  { customer: 'Omar', drinkId: 1, quantity: 2 }
];

for (const order of tuesday) {
  const response = await fetch(`${base}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order)
  });
  console.log(order.customer, response.status);
}
