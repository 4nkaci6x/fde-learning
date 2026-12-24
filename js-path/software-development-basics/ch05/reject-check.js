const base = 'http://localhost:3000';

const badOrders = [
  {
    name: 'quantity 0',
    order: { customer: 'SMOKE-TEST', drinkId: 1, quantity: 0 }
  },
  {
    name: 'quantity 11',
    order: { customer: 'SMOKE-TEST', drinkId: 1, quantity: 11 }
  },
  {
    name: 'drinkId 99',
    order: { customer: 'SMOKE-TEST', drinkId: 99, quantity: 2 }
  },
  {
    name: 'empty customer name',
    order: { customer: '', drinkId: 2, quantity: 1 }
  }
];

async function countOrders() {
  const response = await fetch(`${base}/api/orders`);
  const orders = await response.json();
  return orders.length;
}

try {
  const before = await countOrders();

  for (const testCase of badOrders) {
    const response = await fetch(`${base}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testCase.order)
    });
    const body = await response.json();

    if (response.status === 400 && body.error) {
      console.log(`PASS: ${testCase.name} refused`);
    } else {
      console.log(`FAIL: ${testCase.name} got ${response.status}`);
      process.exitCode = 1;
    }
  }

  const after = await countOrders();

  // A 400 is only the server's word. The count is the proof.
  if (after === before) {
    console.log('PASS: no bad order was saved');
  } else {
    console.log(`FAIL: orders went from ${before} to ${after}`);
    process.exitCode = 1;
  }
} catch (error) {
  console.log(`FAIL: reject check stopped early: ${error.message}`);
  process.exitCode = 1;
}
