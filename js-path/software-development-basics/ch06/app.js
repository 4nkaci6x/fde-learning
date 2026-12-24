// app.js: the front end. It asks the server's API for data
// and puts it on the page.
const form = document.querySelector('#order-form');
const drinkSelect = document.querySelector('#drink');
const message = document.querySelector('#message');
const orderList = document.querySelector('#orders');

// Same as formatDollars in orders.js on the server.
function formatDollars(cents) {
  return '$' + (cents / 100).toFixed(2);
}

// Ask for the menu and add one choice per drink to the list.
async function loadMenu() {
  const response = await fetch('/api/menu');
  const menu = await response.json();
  for (const drink of menu) {
    const option = document.createElement('option');
    option.value = drink.id;
    option.textContent = `${drink.name}, ${formatDollars(drink.price_cents)}`;
    drinkSelect.append(option);
  }
}

// Ask for the orders and show one line per order.
async function loadOrders() {
  const response = await fetch('/api/orders');
  const orders = await response.json();
  orderList.textContent = ''; // empty the list first
  for (const order of orders) {
    const item = document.createElement('li');
    item.textContent =
      `#${order.id} ${order.customer}: ` + `${order.quantity} x ${order.drink}`;
    orderList.append(item);
  }
}

// When the form is sent, POST the order to the API.
form.addEventListener('submit', async event => {
  event.preventDefault(); // stay on this page
  const order = {
    customer: document.querySelector('#customer').value,
    drinkId: Number(drinkSelect.value),
    quantity: Number(document.querySelector('#quantity').value)
  };
  try {
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order)
    });
    const result = await response.json();
    if (response.ok) {
      message.textContent =
        `Thanks, ${result.customer}! Order #${result.id}: ` +
        `${result.quantity} x ${result.drink}, ${formatDollars(result.total_cents)}.`;
      loadOrders();
    } else {
      message.textContent = result.error; // the API says what's wrong
    }
  } catch (error) {
    console.error(error); // for us, in the console
    message.textContent = `Couldn't confirm your order of ${result.drink}. Pls call us before trying again.`; // for the customer, on the page
  }
});

loadMenu();
loadOrders();
