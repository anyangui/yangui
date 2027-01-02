'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync, spawnSync } = require('child_process');

// production rules: the admin role must be earned by proving the inbox, never by signing up first
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mixdeck-mem-'));
const mails = [];
const http = require('http');
const hook = http.createServer((q, r) => { let b = ''; q.on('data', (c) => { b += c; }); q.on('end', () => { mails.push(JSON.parse(b)); r.end('{}'); }); });
Object.assign(process.env, { DATA_DIR: dataDir, NODE_ENV: 'production', ADMIN_EMAILS: 'boss@example.com', SIGNUPS_PER_HOUR: '1000', PUBLIC_URL: 'https://mixdeck.example', MAIL_TRANSPORT: 'webhook' });
let app, base;
test.before(async () => {
  await new Promise((r) => hook.listen(0, '127.0.0.1', r));
  process.env.MAIL_WEBHOOK_URL = 'http://127.0.0.1:' + hook.address().port;
  app = require('../src/index.js').createApp();
  await new Promise((r) => app.server.listen(0, '127.0.0.1', r));
  base = 'http://127.0.0.1:' + app.server.address().port;
});
test.after(() => { app.close(); hook.close(); hook.closeAllConnections(); fs.rmSync(dataDir, { recursive: true, force: true }); });
function client() {
  let cookie = '';
  return async (method, p, { json, headers = {}, body } = {}) => {
    const h = Object.assign({ 'X-MixDeck': '1' }, headers); if (cookie) h.Cookie = cookie;
    if (json !== undefined) { h['Content-Type'] = 'application/json'; body = JSON.stringify(json); }
    const res = await fetch(base + p, { method, headers: h, body });
    res.headers.getSetCookie().forEach((c) => { cookie = /Max-Age=0/.test(c) ? '' : c.split(';')[0]; });
    let data = {}; try { data = await res.json(); } catch (e) { /* not json */ }
    return { status: res.status, data };
  };
}
const signup = (c, email) => c('POST', '/api/auth/signup', { json: { email, password: 'password123', name: 'n', agree: true } });
const mailFor = async (to) => { for (let i = 0; i < 50; i++) { const m = mails.filter((x) => x.to === to).pop(); if (m) return /token=([\w-]+)/.exec(m.text)[1]; await new Promise((r) => setTimeout(r, 20)); } throw new Error('no mail'); };

test('signing up with an ADMIN_EMAILS address is not enough in production; verifying it is', async () => {
  const boss = client();
  assert.equal((await signup(boss, 'boss@example.com')).data.user.role, 'user');
  assert.equal((await boss('GET', '/api/admin/stats')).status, 403);
  const v = await boss('POST', '/api/auth/verify', { json: { token: await mailFor('boss@example.com') } });
  assert.equal(v.data.user.role, 'admin');
  assert.equal((await boss('GET', '/api/admin/stats')).status, 200);
});

test('blocking signs the member out, stops login, hides their tracks; unblocking restores everything; admins are protected', async () => {
  const admin = client(); assert.equal((await admin('POST', '/api/auth/login', { json: { email: 'boss@example.com', password: 'password123' } })).status, 200);
  const m = client(); const uid = (await signup(m, 'm@example.com')).data.user.id;
  const mp3 = path.join(dataDir, 's.mp3'); execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'sine=frequency=440:duration=10', mp3]);
  const meta = { title: 't', artist: 'a', genre: 'pop', vocal: 'ai', lyrics: 'ai', composition: 'ai', plan: 'paid_plan', rights: true };
  const t = (await m('POST', '/api/tracks', { headers: { 'X-Filename': 's.mp3', 'X-Meta': encodeURIComponent(JSON.stringify(meta)) }, body: fs.readFileSync(mp3) })).data.track;
  const set = (c, id, blocked) => c('PATCH', '/api/admin/users/' + id, { json: { blocked } });
  assert.equal((await set(m, uid, true)).status, 403, 'members cannot block');
  assert.equal((await set(admin, uid, 'yes')).status, 400);
  assert.equal((await set(admin, 99999, true)).status, 404);
  const bossId = (await admin('GET', '/api/me')).data.user.id;
  assert.equal((await set(admin, bossId, true)).status, 400, 'an admin cannot be blocked');

  assert.equal((await set(admin, uid, true)).status, 200);
  assert.equal((await m('GET', '/api/me')).data.user, null);
  assert.equal((await m('POST', '/api/auth/login', { json: { email: 'm@example.com', password: 'password123' } })).data.error, 'account_blocked');
  assert.equal((await m('POST', '/api/auth/login', { json: { email: 'm@example.com', password: 'wrong-pass' } })).data.error, 'bad_credentials', 'block state is only told to the owner');
  const anon = client();
  for (const p of ['/api/tracks/' + t.id, '/api/tracks/' + t.id + '/stream', '/t/' + t.id]) assert.equal((await anon('GET', p)).status, 404, p);
  assert.equal((await anon('GET', '/api/tracks?sort=new')).data.tracks.length, 0);
  assert.equal((await admin('GET', '/api/admin/users')).data.users.find((u) => u.id === uid).blocked, true);

  assert.equal((await set(admin, uid, false)).status, 200);
  assert.equal((await m('POST', '/api/auth/login', { json: { email: 'm@example.com', password: 'password123' } })).status, 200);
  assert.equal((await anon('GET', '/api/tracks?sort=new')).data.tracks.length, 1);
});

test('make-admin script promotes an existing account and refuses unknown ones', () => {
  const run = (...a) => spawnSync('node', [path.join(__dirname, '..', 'scripts', 'make-admin.js'), ...a], { env: { ...process.env }, encoding: 'utf8' });
  assert.equal(run('nobody@example.com').status, 1);
  assert.equal(run().status, 2);
  const role = () => app.db.prepare("SELECT role FROM users WHERE email = 'm@example.com'").get().role;
  assert.equal(run('M@example.com').status, 0); assert.equal(role(), 'admin');
  assert.equal(run('m@example.com', '--remove').status, 0); assert.equal(role(), 'user');
});
