// Checks the contact route without needing a real database.
const assert = require('assert');
const http = require('http');
const Message = require('./models/Message');

const saved = [];
Message.create = async (doc) => { saved.push(doc); return doc; };

const app = require('./app');

function post(port, body) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(body);
    const req = http.request(
      { port, path: '/api/contact', method: 'POST', headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) } },
      (res) => { let out = ''; res.on('data', (c) => (out += c)); res.on('end', () => resolve({ status: res.statusCode, body: JSON.parse(out) })); }
    );
    req.on('error', reject);
    req.end(data);
  });
}

const server = app.listen(0, async () => {
  const { port } = server.address();
  try {
    let r = await post(port, { name: 'Asha', email: 'asha@example.com', message: 'Hello there' });
    assert.strictEqual(r.status, 201); assert.strictEqual(saved.length, 1);

    r = await post(port, { name: 'A', email: 'nope', message: 'hi' });
    assert.strictEqual(r.status, 400);
    assert.ok(r.body.errors.name && r.body.errors.email && r.body.errors.message);

    r = await post(port, {});
    assert.strictEqual(r.status, 400);
    assert.strictEqual(saved.length, 1);
    console.log('All contact route tests passed');
  } catch (e) { console.error('FAILED:', e.message); process.exitCode = 1; }
  server.close();
});
