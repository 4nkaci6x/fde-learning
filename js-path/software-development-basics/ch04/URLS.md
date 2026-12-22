https://book.northgaleair.example/flights?from=DEN&to=ORD&date=2026-12-21

- protocol: https://
- domain: book.northgaleair.example
- port: default (443)
- path: /flights
- query: ?from=DEN&to=ORD&date=2026-12-21
- asks for: flights from Denver(DEN) to Chicago(ORD) on 2026-12-21

https://book.northgaleair.example/rebook/NG204

- protocol: https://
- domain: book.northgaleair.example
- port: default (443)
- path: /rebook/NG204
- query: none
- asks for: rebook page for flight NG204 (customer or staff)

https://status.northgaleair.example/api/flights/NG204

- protocol: https://
- domain: status.northgaleair.example
- port: default (443)
- path: /api/flights/NG204
- query: none
- asks for: status of flight# NG204 (customer or staff)

http://localhost:3000/flights/NG204

- protocol: http://
- domain: localhost
- port: 3000
- path: /flights/NG204
- query: none
- asks for: data for flight# NG204 (whichever computer is making the request)
