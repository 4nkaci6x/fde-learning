# Three ways an order can fail

| | Server stopped | Quantity 0 | Drink not on the menu |
| --- | --- | --- | --- |
| Customer sees | Nothing: no thank-you, no error | "Quantity must be a whole number from 1 to 10." | "That drink isn't on today's menu." |
| Status or error | None. Browser: ERR_CONNECTION_REFUSED | 400 Bad Request | 400 Bad Request |
| Stopped by | Nothing was listening | The server's check | The server's check |
| Row saved? | No | No | No |

**Found on the way:** when the server is down, the page fails silently. It should tell the customer that the order wasn't sent, and to try again or call us.

## Reply to Sofia

Hi Sofia,

An order is only real once it's saved in our database, so that's where I'm looking first.

- If it's there, she did order, and it got lost on the way to the kitchen.
- If it isn't, the order never went through.

Please send me her name, what she ordered, and about what time. For now, please make her order again so she isn't left waiting.

I'll update you by 7:10, even if I don't have the answer yet.

Edwin
