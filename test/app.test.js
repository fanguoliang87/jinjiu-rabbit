import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createApp } from '../src/app.js';

async function startServer() {
  const server = createApp().listen(0, '127.0.0.1');
  await once(server, 'listening');
  const { port } = server.address();
  return { server, base: `http://127.0.0.1:${port}` };
}

test('GET /api/health 返回 ok', async (t) => {
  const { server, base } = await startServer();
  t.after(() => server.close());

  const res = await fetch(`${base}/api/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: 'ok', service: 'jinjiu-rabbit' });
});

test('GET / 返回指向 public/ 的入口页', async (t) => {
  const { server, base } = await startServer();
  t.after(() => server.close());

  const res = await fetch(`${base}/`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type'), /text\/html/);
  const html = await res.text();
  assert.match(html, /jinjiu-rabbit/);
  assert.match(html, /url=public\//);
});

test('GET /public/ 返回应用页面', async (t) => {
  const { server, base } = await startServer();
  t.after(() => server.close());

  const res = await fetch(`${base}/public/`);
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.match(html, /jinjiu-rabbit/);
  assert.match(html, /href="style.css"/);
});

test('GET /api/greeting 支持 name 参数与默认值', async (t) => {
  const { server, base } = await startServer();
  t.after(() => server.close());

  const withName = await (await fetch(`${base}/api/greeting?name=jinjiu`)).json();
  assert.equal(withName.message, '你好，jinjiu！');

  const fallback = await (await fetch(`${base}/api/greeting`)).json();
  assert.equal(fallback.message, '你好，rabbit！');
});
