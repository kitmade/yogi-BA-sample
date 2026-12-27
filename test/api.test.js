import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../server/app.js';
import { createStore } from '../server/db.js';

const good = { name: ' Sam ', email: 'sam@example.com', phone: '', message: 'Hello' };

async function withServer(store, run) {
  const server = createApp(store).listen(0);
  const url = `http://localhost:${server.address().port}/api/contact`;
  const post = (body) =>
    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    });
  try {
    await run(post);
  } finally {
    server.close();
  }
}

test('saves a trimmed valid submission', async () => {
  const saved = [];
  await withServer({ save: async (e) => saved.push(e) }, async (post) => {
    assert.equal((await post(good)).status, 201);
  });
  assert.equal(saved[0].name, 'Sam');
});

test('rejects invalid input and bad JSON without saving', async () => {
  const saved = [];
  await withServer({ save: async (e) => saved.push(e) }, async (post) => {
    const res = await post({ email: 'nope', phone: 'abc' });
    assert.equal(res.status, 400);
    assert.deepEqual(Object.keys((await res.json()).errors).sort(), ['email', 'message', 'name', 'phone']);
    assert.equal((await post('{bad')).status, 400);
  });
  assert.equal(saved.length, 0);
});

test('ignores honeypot submissions', async () => {
  const saved = [];
  await withServer({ save: async (e) => saved.push(e) }, async (post) => {
    await post({ ...good, website: 'spam' });
  });
  assert.equal(saved.length, 0);
});

test('returns 500 when saving fails', async () => {
  await withServer({ save: async () => { throw new Error('down'); } }, async (post) => {
    assert.equal((await post(good)).status, 500);
  });
});

test('production refuses to start without a database', async () => {
  await assert.rejects(createStore(undefined, { production: true }), /DATABASE_URL/);
});
