const http = require('http');
const port = process.env.PORT || 3000;
const orders = [
  {id: 1, customer: "Jane", total: 120.10},
  {id: 2, customer: "Omar", total: 59.49},
  {id: 3, customer: "Li", total: 310.00}
];
const server = http.createServer((req, res) => {
  if (req.url === '/health') { res.writeHead(200); res.end('ok'); return; }
  if (req.url === '/orders') { res.writeHead(200, {'Content-Type':'application/json'}); res.end(JSON.stringify(orders)); return; }
  res.writeHead(200, {'Content-Type':'application/json'});
  res.end(JSON.stringify({app:'nodejs-ci-cd', author:'Akwad', version: process.env.VERSION || 'v1'}));
});
server.listen(port, () => console.log('listening on', port));
