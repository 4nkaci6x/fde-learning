# Chapter 5: How an app fits together

Ticket JS-1.5 at Juniper. Finished Dec 24, 2026.

## The main points

- A web app has three parts: the **page** (what people see), the **server** (checks and decides) and the **database** (remembers).
- Only the server talks to the database.
- **GET** reads something. **POST** sends something new.
- `npm start` runs the start command written in `package.json`.
- Memory empties when a program stops. The database is a file, so it stays.
- **A click isn't an order. A row in the database is an order.**

## Code patterns I can reuse

Ask a server for data:

```javascript
const response = await fetch(`${base}/api/orders`);
const orders = await response.json();
```

Send something new:

```javascript
await fetch(`${base}/api/orders`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(order)
});
```

Match two lists with a map:

```javascript
const online = new Map();
for (const order of orders) online.set(order.customer, order);
if (!online.has(sale.customer)) { /* missing */ }
```

## What the builds taught me

- **smoke.js:** one command that says whether customers can order.
- **reject-check.js:** test the "no" as well as the "yes". Measure, act, measure again.
- **reconcile.js:** check both directions, or half the problems stay hidden.
- Print the real reason in a `catch`. A guess can send someone to the wrong place.
- Set the exit code on **every** failure. One failure can hide another check that's broken.
- Compare money in cents, and show it in dollars.
- A map keeps one value per key, so match on something unique, such as an order number.
- Mark test data (`SMOKE-TEST`) so nobody mistakes it for a real order.

## On the job

When two systems disagree, don't ask which one is wrong. Ask which one is right about this question, then show exactly where they differ.
