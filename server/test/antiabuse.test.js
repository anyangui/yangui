'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mixdeck-abuse-'));
process.env.DATA_DIR = dataDir;
process.env.MIXDECK_SEPARATOR = 'stub';
process.env.ADMIN_EMAILS = 'admin@example.com';
process.env.NODE_ENV = 'test';
process.env.SIGNUPS_PER_HOUR = '1000';
process.env.MAIL_TRANSPORT = 'memory'; // mail "configured" => unverified accounts are down-weighted
process.env.PUBLIC_URL = 'https://mixdeck.example';
process.env.MAX_TRACK_UPLOADS_PER_DAY = '50';
const { createApp } = require('../src/index.js');

let app, base;
const mp3 = path.join(dataDir, 's.mp3');
test.before(async () => {
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'sine=frequency=440:duration=10', '-ac', '2', mp3]);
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
    return { status: res.status, data: ct.includes('json') ? await res.json() : await res.text() };
  };
}
// age: 'new' (just signed up) | 'old' (3 days) ; verified: mark the email as confirmed
async function mk(email, { age = 'old', verified = true } = {}) {
  const c = client();
  assert.equal((await c('POST', '/api/auth/signup', { json: { email, password: 'password123', name: 'n', agree: true } })).status, 201);
  if (age === 'old') app.db.prepare('UPDATE users SET created_at = ? WHERE email = ?').run(Date.now() - 3 * 86400000, email);
  if (verified) app.db.prepare('UPDATE users SET email_verified_at = ? WHERE email = ?').run(Date.now(), email);
  return c;
}
const META = { title: 't', artist: 'a', genre: 'pop', vocal: 'ai', lyrics: 'ai', composition: 'ai', plan: 'paid_plan', rights: true };
const publish = async (c, title) => (await c('POST', '/api/tracks', { headers: { 'X-Filename': 's.mp3', 'X-Meta': encodeURIComponent(JSON.stringify({ ...META, title })) }, body: fs.readFileSync(mp3) })).data.track;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// start every play first, wait the minimum listening time once, then confirm them all
async function playAll(track, clients) {
  const starts = await Promise.all(clients.map((c) => c('POST', '/api/tracks/' + track.id + '/play-start')));
  await sleep(5300);
  return Promise.all(clients.map((c, i) => c('POST', '/api/tracks/' + track.id + '/play', { json: { token: starts[i].data.token } })));
}
const score = async (c, id) => (await c('GET', '/api/tracks?sort=new&period=week')).data.tracks.find((t) => t.id === id);
const chartScore = async (c, id) => (await c('GET', '/api/tracks?sort=chart&period=week')).data.tracks.find((t) => t.id === id);

test('how much a play counts depends on who played it', async () => {
  const owner = await mk('o@example.com');
  const tNew = await publish(owner, 'new-acct'), tAnon = await publish(owner, 'anon'), tUnver = await publish(owner, 'unverified'), tFull = await publish(owner, 'full');
  const fresh = await mk('fresh@example.com', { age: 'new' });
  const anon = client();
  const unver = await mk('unver@example.com', { verified: false });
  const full = await mk('full@example.com');
  const watcher = await mk('watch@example.com');

  const [rNew] = await playAll(tNew, [fresh]);
  assert.equal(rNew.data.counted, false, 'account younger than 24 h does not count');
  const [rAnon] = await playAll(tAnon, [anon]);
  assert.equal(rAnon.data.counted, true);
  const [rUn] = await playAll(tUnver, [unver]);
  assert.equal(rUn.data.counted, true);
  const [rFull] = await playAll(tFull, [full]);
  assert.equal(rFull.data.counted, true);

  assert.equal((await chartScore(watcher, tNew.id)).score, 0);
  assert.equal((await chartScore(watcher, tAnon.id)).score, 0.5, 'anonymous play is worth half');
  assert.equal((await chartScore(watcher, tUnver.id)).score, 0.5, 'unverified address is worth half');
  assert.equal((await chartScore(watcher, tFull.id)).score, 1);
  assert.equal((await score(watcher, tNew.id)).plays, 0, 'shown listener count excludes plays that count for nothing');
  const order = (await watcher('GET', '/api/tracks?sort=chart&period=week')).data.tracks.map((t) => t.title);
  assert.ok(order.indexOf('full') < order.indexOf('anon') && order.indexOf('anon') < order.indexOf('new-acct') + 0 || order[0] === 'full');
});

test('one network address cannot pile up plays on a track (3 per 24 h), however many accounts it uses', async () => {
  const owner = await mk('o2@example.com');
  const t = await publish(owner, 'ipcap');
  const fans = [];
  for (let i = 0; i < 5; i++) fans.push(await mk('ipfan' + i + '@example.com'));
  const results = await playAll(t, fans);
  const counted = results.map((r) => r.data.counted);
  assert.equal(counted.filter(Boolean).length, 3, JSON.stringify(counted));
  assert.equal((await chartScore(fans[0], t.id)).score, 3);
  assert.equal((await score(fans[0], t.id)).plays, 3);
});

test('likes from accounts younger than 24 h are shown but do not move the chart', async () => {
  const owner = await mk('o3@example.com');
  const t = await publish(owner, 'likes');
  const fresh = await mk('likefresh@example.com', { age: 'new' });
  const old = await mk('likeold@example.com');
  await fresh('POST', '/api/tracks/' + t.id + '/like');
  let item = await chartScore(old, t.id);
  assert.equal(item.likes, 1); assert.equal(item.score, 0);
  await old('POST', '/api/tracks/' + t.id + '/like');
  // a like only counts if the account was already a day old when it liked
  app.db.prepare('UPDATE track_likes SET created_at = ? WHERE user_id = (SELECT id FROM users WHERE email = ?)').run(Date.now(), 'likeold@example.com');
  item = await chartScore(old, t.id);
  assert.equal(item.likes, 2); assert.equal(item.score, 3);
});

test('admin sees tracks whose recent plays look manufactured; others do not', async () => {
  const owner = await mk('o4@example.com');
  const bad = await publish(owner, 'botted'), fine = await publish(owner, 'organic');
  const ins = app.db.prepare('INSERT INTO track_plays (track_id, viewer, created_at, weight, ip_hash) VALUES (?,?,?,?,?)');
  for (let i = 0; i < 20; i++) ins.run(bad.id, 'a:' + i, Date.now(), 0.5, 'sameip');        // 20 anonymous viewers behind one address
  for (let i = 0; i < 20; i++) ins.run(fine.id, 'u:' + (100 + i), Date.now(), 1, 'ip' + i);   // 20 established viewers, 20 addresses
  const admin = await mk('admin@example.com');
  const user = await mk('plain@example.com');
  assert.equal((await user('GET', '/api/admin/suspicious')).status, 403);
  const list = (await admin('GET', '/api/admin/suspicious')).data.tracks;
  const hit = list.find((x) => x.trackId === bad.id);
  assert.ok(hit, JSON.stringify(list));
  assert.equal(hit.lowTrustShare, 1); assert.ok(hit.addressRatio <= 0.4);
  assert.ok(!list.some((x) => x.trackId === fine.id));
});

test('throw-away accounts and visitors can report, but only established members can hide a track', async () => {
  const owner = await mk('o5@example.com');
  const t = await publish(owner, 'report-bombed');
  const report = (c) => c('POST', '/api/tracks/' + t.id + '/report', { json: { reason: 'spam' } });
  for (let i = 0; i < 4; i++) assert.equal((await report(await mk('bomb' + i + '@example.com', { age: 'new' }))).status, 201);
  assert.equal((await report(client())).status, 201);
  assert.equal((await client()('GET', '/api/tracks/' + t.id)).status, 200, 'five low-trust reports do not take it down');
  for (let i = 0; i < 3; i++) await report(await mk('member' + i + '@example.com'));
  assert.equal((await client()('GET', '/api/tracks/' + t.id)).status, 404, 'three established members do');
});

test('address pseudonyms are keyed (not a plain hash) and are erased after 48 h', async () => {
  const crypto = require('crypto');
  const rows = app.db.prepare("SELECT DISTINCT ip_hash FROM track_plays WHERE ip_hash NOT IN ('', 'sameip') AND ip_hash NOT LIKE 'ip%'").all().map((r) => r.ip_hash);
  assert.ok(rows.length >= 1);
  for (const ip of ['127.0.0.1', '::ffff:127.0.0.1']) assert.ok(!rows.includes(crypto.createHash('sha256').update(ip).digest('hex').slice(0, 16)));
  app.db.prepare('UPDATE track_plays SET created_at = ? WHERE viewer = ?').run(Date.now() - 49 * 3600 * 1000, 'a:0');
  app.housekeeping();
  assert.equal(app.db.prepare("SELECT ip_hash FROM track_plays WHERE viewer = 'a:0'").get().ip_hash, '');
  assert.equal(app.db.prepare("SELECT ip_hash FROM track_plays WHERE viewer = 'a:1'").get().ip_hash, 'sameip');
});
