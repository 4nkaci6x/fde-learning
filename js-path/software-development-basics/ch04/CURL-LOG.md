$ curl -i http://localhost:3000/flights/NG204
HTTP/1.1 200 OK
Content-Type: application/json
Date: Tue, 22 Dec 2026 09:50:03 GMT
Connection: keep-alive
Keep-Alive: timeout=5
Transfer-Encoding: chunked

{"id":"NG204","from":"DEN","to":"ORD","status":"on time"}

$ curl -i http://localhost:3000/broken
HTTP/1.1 500 Internal Server Error
Content-Type: text/plain
Date: Tue, 22 Dec 2026 09:50:36 GMT
Connection: keep-alive
Keep-Alive: timeout=5
Transfer-Encoding: chunked

Something went wrong on the server

$ curl -i http://localhost:3000/flights/NG999
HTTP/1.1 404 Not Found
Content-Type: text/plain
Date: Tue, 22 Dec 2026 09:51:21 GMT
Connection: keep-alive
Keep-Alive: timeout=5
Transfer-Encoding: chunked

Not found
