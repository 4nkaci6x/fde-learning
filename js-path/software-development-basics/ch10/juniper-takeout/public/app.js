const form = document.querySelector('#order-form');
const customer = document.querySelector('#customer');
const dishList = document.querySelector('#dish');
const quantity = document.querySelector('#quantity');
const tip = document.querySelector('#tip');
const message = document.querySelector('#message');

function formatDollars(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

// Fill the dish list from the server's menu
const menuResponse = await fetch('/api/menu');
const menu = await menuResponse.json();
for (const dish of menu) {
  const option = document.createElement('option');
  option.value = dish.id;
  option.textContent = `${dish.name}, ${formatDollars(dish.price_cents)}`;
  dishList.append(option);
}

form.addEventListener('submit', async event => {
  event.preventDefault();

  const response = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      customer: customer.value,
      dish_id: Number(dishList.value),
      quantity: Number(quantity.value),
      tip_cents: Number(tip.value)
    })
  });
  const result = await response.json();

  if (!response.ok) {
    message.textContent = result.error;
    return;
  }
  message.textContent =
    `Thanks, ${result.customer}! Order #${result.id}: ` +
    `${result.quantity} x ${result.dish}, ${formatDollars(result.total_cents)}.` +
    ` Ready in ${result.pickup_minutes} minutes.`;
});
