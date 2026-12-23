# Is the order real? Three places to look

## 1. On the page

The order I placed is in the list of orders.

## 2. Through the API

```bash
curl http://localhost:3000/api/orders
```

```json
[
  {
    "id": 1,
    "customer": "Edwin",
    "drink": "Mocha",
    "quantity": 1,
    "total_cents": 550
  },
  {
    "id": 2,
    "customer": "Edwin",
    "drink": "Cold brew",
    "quantity": 1,
    "total_cents": 450
  },
  {
    "id": 3,
    "customer": "Kim",
    "drink": "Cold brew",
    "quantity": 1,
    "total_cents": 450
  }
]
```

## 3. In the database

```bash
node sql.js "SELECT * FROM orders WHERE customer = 'Kim'"
```

```text
┌─────────┬────┬──────────┬─────────────┬──────────┬─────────────┐
│ (index) │ id │ customer │ drink       │ quantity │ total_cents │
├─────────┼────┼──────────┼─────────────┼──────────┼─────────────┤
│ 0       │ 3  │ 'Kim'    │ 'Cold brew' │ 1        │ 450         │
└─────────┴────┴──────────┴─────────────┴──────────┴─────────────┘
```

## After a restart

I stopped the server with Ctrl+C, ran `npm start`, and asked again:

```text
┌─────────┬────┬──────────┬─────────────┬──────────┬─────────────┐
│ (index) │ id │ customer │ drink       │ quantity │ total_cents │
├─────────┼────┼──────────┼─────────────┼──────────┼─────────────┤
│ 0       │ 3  │ 'Kim'    │ 'Cold brew' │ 1        │ 450         │
└─────────┴────┴──────────┴─────────────┴──────────┴─────────────┘
```

The order is still there, because it's in the file kc.db, not in memory.
