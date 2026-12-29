'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mixdeck-usage-'));
process.env.DATA_DIR = dataDir;
process.env.MIXDECK_SEPARATOR = 'stub';
process.env.ADMIN_EMAILS = 'admin@example.com';
process.env.NODE_ENV = 'test';
process.env.SIGNUPS_PER_HOUR = '1000';
process.env.MAIL_TRANSPORT = 'memory';
process.env.PUBLIC_URL = 'https://mixdeck.example';
process.env.FIXED_MONTHLY_KRW = '500';
process.env.COST_PER_GB_TRANSFER_KRW = '1000000000'; // absurd on purpose: a few KB of streaming blows the budget
process.env.MONTHLY_BUDGET_KRW = '1000';
const { createApp } = require('../src/index.js');

let app, base;
const mp3 = path.join(dataDir, 's.mp3'), wav = path.join(dataDir, 's.wav');
test.before(async () => {
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'sine=frequency=440:duration=10', '-ac', '2', mp3]);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'sine=frequency=330:duration=2', '-ac', '2', wav]);
  app = createApp();
  await new Promise((r) => app.server.listen(0, '127.0.0.1', r));
  base = 'http://127.0.0.1:' + app.server.address().port;
});
test.after(() => { app.close(); fs.rmSync(dataDir, { recursive: true, force: true }); });

function client() {
  let cookie = '';
  return async (method, p, { json, headers = {}, body } = {}) => {
    const h = Object.assign({ 'X-MixDeck': '1' }, headers);
    if (cookie) h.Cookie = cookie;
    let payload = body;
    if (json !== undefined) { h['Content-Type'] = 'application/json'; payload = JSON.stringify(json); }
    const res = await fetch(base + p, { method, headers: h, body: payload });
    (res.headers.getSetCookie ? res.headers.getSetCookie() : []).forEach((c) => { cookie = /Max-Age=0/.test(c) ? '' : c.split(';')[0]; });
    const ct = res.headers.get('content-type') || '';
    return { status: res.status, data: ct.includes('json') ? await res.json() : Buffer.from(await res.arrayBuffer()) };
  };
}
const mk = async (email) => { const c = client(); assert.equal((await c('POST', '/api/auth/signup', { json: { email, password: 'password123', name: 'n', agree: true } })).status, 201); return c; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const META = { title: 't', artist: 'a', genre: 'pop', vocal: 'ai', lyrics: 'ai', composition: 'ai', plan: 'paid_plan', rights: true };

test('usage counters, admin-only usage endpoint, estimated cost and the budget guard on stem separation', async () => {
  const admin = await mk('admin@example.com');
  const user = await mk('u@example.com');
  assert.equal((await user('GET', '/api/admin/usage')).status, 403);

  let u = (await admin('GET', '/api/admin/usage')).data.usage;
  assert.equal(u.budget.exceeded, false);
  assert.equal(u.estimate.total, 500);
  assert.equal(u.pricesSet, true);
  assert.ok(u.totals.mailsSent >= 2, 'verification mails counted');

  const file = fs.readFileSync(mp3);
  const up = await user('POST', '/api/tracks', { headers: { 'X-Filename': 's.mp3', 'X-Meta': encodeURIComponent(JSON.stringify(META)) }, body: file });
  assert.equal(up.status, 201);
  // the separation endpoint is still open: the budget is not used up yet
  const okJob = await user('POST', '/api/jobs', { headers: { 'X-Filename': 's.wav', 'X-Retention': 'once' }, body: fs.readFileSync(wav) });
  assert.equal(okJob.status, 202);
  for (let i = 0; i < 100; i++) { // let the stub job finish so nothing touches the DB after the test
    const j = (await user('GET', '/api/jobs/' + okJob.data.job.id)).data.job;
    if (j.status === 'done' || j.status === 'failed') break;
    await sleep(100);
  }

  const streamed = await user('GET', '/api/tracks/' + up.data.track.id + '/stream');
  assert.equal(streamed.data.length, file.length);
  await sleep(200);
  u = (await admin('GET', '/api/admin/usage')).data.usage;
  assert.equal(u.totals.streamBytes, file.length);
  assert.ok(u.totals.streamRequests >= 1);
  assert.ok(u.totals.uploadBytes >= file.length, 'uploads counted');
  assert.equal(u.now.tracks, 1);
  assert.equal(u.now.tracksBytes, file.length);
  assert.ok(u.estimate.transfer > 0 && u.estimate.total > 500);
  assert.equal(u.budget.exceeded, true);
  assert.ok(u.budget.usedPct >= 100);

  // over budget: new separations are refused with a clear message, everything else keeps working
  const blocked = await user('POST', '/api/jobs', { headers: { 'X-Filename': 's.wav', 'X-Retention': 'once' }, body: fs.readFileSync(wav) });
  assert.equal(blocked.status, 503);
  assert.equal(blocked.data.error, 'budget_exceeded');
  assert.equal((await user('GET', '/api/tracks?sort=new')).status, 200);

  const series = (await admin('GET', '/api/admin/usage')).data.series;
  assert.equal(series.length, 30);
  assert.equal(series[29].streamBytes, file.length);
  assert.equal((await admin('GET', '/api/admin/usage?month=bogus')).status, 200, 'bad month falls back to the current one');
});
