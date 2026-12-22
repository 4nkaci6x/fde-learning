import http from 'node:http';

const server = http.createServer((request, response) => {
  const flight = {
    id: 'NG204',
    from: 'DEN',
    to: 'ORD',
    status: 'on time'
  };

  console.log(`${request.method} ${request.url}`);
  console.log(`  accepts: ${request.headers['accept']}`);
  if (request.url === '/flights/NG204') {
    response.writeHead(200, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify(flight));
  } else if (request.url === '/broken') {
    response.writeHead(500, { 'Content-Type': 'text/plain' });
    response.end('Something went wrong on the server\n');
  } else {
    response.writeHead(404, { 'Content-Type': 'text/plain' });
    response.end('Not found\n');
  }
});

server.listen(3000, () => {
  console.log('Listening on http://localhost:3000');
});
