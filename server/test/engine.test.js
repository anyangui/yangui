'use strict';
// With the real-engine setting but no Demucs/PyTorch installed, the server must say so honestly
// instead of pretending to separate anything.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mixdeck-eng-'));
process.env.DATA_DIR = dataDir;
process.env.MIXDECK_SEPARATOR = 'demucs';
process.env.PYTHON_BIN = 'python3';
process.env.NODE_ENV = 'test';
process.env.SIGNUPS_PER_HOUR = '1000';
const { createApp } = require('../src/index.js');

test('demucs engine missing -> health says unavailable and uploads are refused with 503', async () => {
  const app = createApp();
  await new Promise((r) => app.server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + app.server.address().port;
  const health = await (await fetch(base + '/api/health')).json();
  assert.equal(health.separation.available, false);
  const su = await fetch(base + '/api/auth/signup', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-MixDeck': '1' }, body: JSON.stringify({ email: 'e@example.com', password: 'long enough pw', agree: true }) });
  const cookie = su.headers.getSetCookie()[0].split(';')[0];
  const up = await fetch(base + '/api/jobs', { method: 'POST', headers: { Cookie: cookie, 'X-MixDeck': '1', 'X-Filename': 'a.wav', 'X-Retention': 'once' }, body: Buffer.from('x') });
  assert.equal(up.status, 503);
  assert.equal((await up.json()).error, 'engine_unavailable');
  app.close();
  fs.rmSync(dataDir, { recursive: true, force: true });
});
