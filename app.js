const http = require('http');
const os = require('os');
const port = process.env.PORT || 3000;
const name = process.env.NAME && process.env.NAME.trim() !== '' ? process.env.NAME : 'user';

console.log(`Hello ${name}`);

const server = http.createServer((req, res) => {
  const { method, url } = req;

  if (url === '/health') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('OK');
    return;
  }

  if (method === 'GET' && url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(`Hello ${name} - version 2 from ${os.hostname()}`);
    return;
  }

  if (method === 'GET' && url === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('About page');
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found');
});

server.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
