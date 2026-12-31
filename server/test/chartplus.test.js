'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mixdeck-cp-'));
process.env.DATA_DIR = dataDir;
process.env.MIXDECK_SEPARATOR = 'stub';
process.env.NODE_ENV = 'test';
process.env.SIGNUPS_PER_HOUR = '1000';
process.env.MAIL_TRANSPORT = 'memory';
process.env.PUBLIC_URL = 'https://mixdeck.example';
process.env.MAX_TRACK_UPLOADS_PER_DAY = '50';
process.env.SITE_DIR = path.join(dataDir, 'site');
const { createApp } = require('../src/index.js');

let app, base;
const mp3 = path.join(dataDir, 's.mp3');
test.before(async () => {
  fs.mkdirSync(process.env.SITE_DIR);
  fs.writeFileSync(path.join(process.env.SITE_DIR, 'embed.html'), '<html>embed</html>');
  fs.writeFileSync(path.join(process.env.SITE_DIR, 'chart.html'), '<html>chart</html>');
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
    return { status: res.status, data: ct.includes('json') ? await res.json() : await res.text(), headers: res.headers };
  };
}
const mk = async (email) => { const c = client(); assert.equal((await c('POST', '/api/auth/signup', { json: { email, password: 'password123', name: 'n', agree: true } })).status, 201); return c; };
const META = { title: '곡', artist: '아티스트', genre: 'pop', vocal: 'ai', lyrics: 'human', composition: 'ai', plan: 'paid_plan', rights: true };
const upload = (c, meta = {}) => c('POST', '/api/tracks', { headers: { 'X-Filename': 's.mp3', 'X-Meta': encodeURIComponent(JSON.stringify({ ...META, ...meta })) }, body: fs.readFileSync(mp3) });

test('country: validated on upload, returned, and filterable', async () => {
  const u = await mk('c1@example.com');
  assert.equal((await upload(u, { country: 'ZZ' })).data.error, 'bad_country');
  const kr = (await upload(u, { title: '한국곡', country: 'KR' })).data.track;
  const jp = (await upload(u, { title: '일본곡', country: 'JP' })).data.track;
  const none = (await upload(u, { title: '국가없음' })).data.track;
  assert.equal(kr.country, 'KR'); assert.equal(none.country, '');
  const only = async (q) => (await u('GET', '/api/tracks?sort=new&' + q)).data.tracks.map((t) => t.title);
  assert.deepEqual(await only('country=KR'), ['한국곡']);
  assert.deepEqual(await only('country=JP'), ['일본곡']);
  assert.equal((await only('country=XX')).length >= 3, true, 'unknown country is ignored, not an error');
  assert.deepEqual(await only('country=KR&genre=rock'), []);
  assert.ok(jp.id && none.id);
});

test('discover: only the last 72 h, never-heard first, and the order is not fixed', async () => {
  const u = await mk('c2@example.com');
  const made = [];
  for (let i = 0; i < 6; i++) made.push((await upload(u, { title: 'D' + i })).data.track);
  // one old track (5 days) must not appear, one popular new track goes last
  app.db.prepare('UPDATE tracks SET created_at = ? WHERE id = ?').run(Date.now() - 5 * 86400000, made[0].id);
  const l1 = await mk('l1@example.com');
  app.db.prepare('INSERT INTO track_plays (track_id, viewer, created_at) VALUES (?,?,?)').run(made[1].id, 'u:999', Date.now());
  const ids = (await l1('GET', '/api/tracks?sort=discover&limit=10')).data.tracks.map((t) => t.id);
  assert.ok(!ids.includes(made[0].id), 'older than 72 h excluded');
  assert.equal(ids[ids.length - 1], made[1].id, 'the one that was already heard goes last');
  const orders = new Set();
  for (let i = 0; i < 12; i++) orders.add((await l1('GET', '/api/tracks?sort=discover&limit=10')).data.tracks.map((t) => t.id).slice(0, 4).join());
  assert.ok(orders.size > 1, 'ties are shuffled, not ordered by upload time');
});

test('share page: Open Graph tags with escaped text, hidden for removed tracks; embed may be framed, other pages may not', async () => {
  const u = await mk('c3@example.com');
  const t = (await upload(u, { title: '<script>alert(1)</script> "곡"', artist: 'A&B' })).data.track;
  const anon = client();
  const r = await anon('GET', '/t/' + t.id);
  assert.equal(r.status, 200);
  assert.match(r.data, /<meta property="og:title" content="&lt;script&gt;alert\(1\)&lt;\/script&gt; &quot;곡&quot; — A&amp;B">/);
  assert.doesNotMatch(r.data, /<script>alert\(1\)/);
  assert.match(r.data, /og:url" content="https:\/\/mixdeck\.example\/t\//);
  assert.match(r.data, /location\.replace\("\/chart\.html#t=/);
  assert.equal((await anon('GET', '/t/' + 'a'.repeat(20))).status, 404);
  assert.equal((await anon('GET', '/t/not-an-id')).status, 404);

  const emb = await anon('GET', '/embed.html');
  assert.equal(emb.status, 200);
  assert.equal(emb.headers.get('content-security-policy'), 'frame-ancestors *');
  assert.equal(emb.headers.get('x-frame-options'), null);
  const chart = await anon('GET', '/chart.html');
  assert.equal(chart.headers.get('x-frame-options'), 'SAMEORIGIN');

  // after removal the share page disappears with the track
  const del = await u('DELETE', '/api/tracks/' + t.id);
  assert.equal(del.status, 200);
  assert.equal((await anon('GET', '/t/' + t.id)).status, 404);
});
