const base = 'http://localhost:3000';

const till = [
  { customer: 'Maya', total_cents: 525 },
  { customer: 'Leo', total_cents: 550 },
  { customer: 'Nina', total_cents: 450 },
  { customer: 'Ruth', total_cents: 300 }
];

function dollars(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

try {
  const response = await fetch(`${base}/api/orders`);
  const orders = await response.json();
  const online = new Map();

  for (const order of orders) {
    online.set(order.customer, order);
  }

  for (const sale of till) {
    if (!online.has(sale.customer)) {
      console.log(`On the till, not online: ${sale.customer}`);
      process.exitCode = 1;
    } else {
      const order = online.get(sale.customer);
      if (order.total_cents !== sale.total_cents) {
        console.log(
          `${sale.customer}: till ${dollars(sale.total_cents)}, online ${dollars(order.total_cents)}`
        );
        process.exitCode = 1;
      }
    }
  }
  const onTill = new Map();
  let skipped = 0;
  for (const sale of till) {
    onTill.set(sale.customer, sale);
  }
  for (const order of orders) {
    if (order.customer === 'SMOKE-TEST') {
      skipped++;
    } else if (!onTill.has(order.customer)) {
      console.log(`Online, not on the till: ${order.customer}`);
      process.exitCode = 1;
    }
  }
  console.log(`Skipped test orders: ${skipped}`);
} catch (error) {
  console.log(`FAIL: reconcile stopped early: ${error.message}`);
  process.exitCode = 1;
}
