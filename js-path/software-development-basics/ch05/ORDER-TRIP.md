# One order, from click to database

| # | Method and path | What it asked for |
| --- | --- | --- |
| 1 | GET / | The page itself |
| 2 | GET /style.css | How the page looks |
| 3 | GET /app.js | What the page does |
| 4 | GET /api/menu | The drinks for the list |
| 5 | GET /api/orders | The orders so far |
| 6 | POST /api/orders | Save this new order |
| 7 | GET /api/orders | The orders again, now with the new one |

**The request that saved the order:** number 6, POST /api/orders

**How I know:** it's the only POST. All the others are GET, which only reads.
