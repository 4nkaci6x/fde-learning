const base = 'http://localhost:3000';

try {
  const response = await fetch(`${base}/api/menu`);
  const menu = await response.json();

  if (response.status === 200 && menu.length > 0) {
    console.log('PASS: menu');
  } else {
    console.log('FAIL: menu');
    process.exitCode = 1;
  }
  const orderResponse = await fetch(`${base}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ customer: 'SMOKE-TEST', drinkId: 1, quantity: 1 })
  });
  const order = await orderResponse.json();
  if (orderResponse.status === 201) {
    console.log('PASS: order');
  } else {
    console.log('FAIL: order');
    process.exitCode = 1;
  }

  const listResponse = await fetch(`${base}/api/orders`);
  const orders = await listResponse.json();
  let found = false;
  for (const item of orders) {
    if (order.id === item.id) {
      found = true;
    }
  }
  if (found) {
    console.log('PASS: order saved');
  } else {
    console.log('FAIL: order saved');
    process.exitCode = 1;
  }
} catch (error) {
  console.log(`FAIL: smoke test stopped early: ${error.message}`);
  process.exitCode = 1;
}
