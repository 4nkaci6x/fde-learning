import http from 'node:http';
import { readFile } from 'node:fs/promises';
import {
  checkOrder,
  findDish,
  orderTotalCents,
  pickupMinutes
} from './rules.js';
import { addOrder, listOrders, menu } from './store.js';

const PORT = 3000;

const pageFiles = {
  '/': { path: 'index.html', type: 'text/html' },
  '/app.js': { path: 'app.js', type: 'text/javascript' }
};

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

// Collects the text that came with a request
async function readBody(req) {
  let text = '';
  for await (const chunk of req) {
    text += chunk;
  }
  return text;
}

// POST /api/orders ends up here
function placeOrder(res, order) {
  const problem = checkOrder(order, menu);
  if (problem !== null) {
    sendJson(res, 400, { error: problem });
    return;
  }

  const minutes = pickupMinutes(listOrders());
  const dish = findDish(menu, order.dish_id);
  const total = orderTotalCents(dish, order.quantity, order.tip_cents);
  const saved = addOrder({
    customer: order.customer,
    dish: dish.name,
    quantity: order.quantity,
    total_cents: total
  });
  sendJson(res, 201, {
    id: saved.id,
    customer: saved.customer,
    dish: saved.dish,
    quantity: saved.quantity,
    total_cents: saved.total_cents,
    pickup_minutes: minutes
  });
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === 'GET' && req.url === '/api/menu') {
      sendJson(res, 200, menu);
    } else if (req.method === 'GET' && req.url === '/api/orders') {
      sendJson(res, 200, listOrders());
    } else if (req.method === 'POST' && req.url === '/api/orders') {
      placeOrder(res, JSON.parse(await readBody(req)));
    } else if (req.method === 'GET' && pageFiles[req.url]) {
      const file = pageFiles[req.url];
      const text = await readFile(
        new URL(`./public/${file.path}`, import.meta.url)
      );
      res.writeHead(200, { 'Content-Type': `${file.type}; charset=utf-8` });
      res.end(text);
    } else {
      sendJson(res, 404, { error: 'Not found' });
    }
  } catch (error) {
    console.error(error);
    sendJson(res, 500, { error: 'Something went wrong' });
  }
});

server.listen(PORT, () => {
  console.log(`Juniper takeout is running at http://localhost:${PORT}`);
});
