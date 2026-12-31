'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mixdeck-tracks-'));
process.env.DATA_DIR = dataDir;
process.env.MIXDECK_SEPARATOR = 'stub';
process.env.ADMIN_EMAILS = 'admin@example.com';
process.env.NODE_ENV = 'test';
process.env.SIGNUPS_PER_HOUR = '1000';
process.env.MAIL_TRANSPORT = 'memory';
process.env.MAX_TRACK_MB = '3';
process.env.MAX_TRACK_UPLOADS_PER_DAY = '20';
const { createApp } = require('../src/index.js');

let app, base;
const mp3 = path.join(dataDir, 's.mp3'), short = path.join(dataDir, 'short.mp3'), big = path.join(dataDir, 'big.wav');
test.before(async () => {
  const gen = (out, sec, freq) => execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'sine=frequency=' + freq + ':duration=' + sec, '-ac', '2', out]);
  gen(mp3, 10, 440); gen(short, 3, 330); gen(big, 30, 220); // 30 s of 44.1k stereo wav > 3 MB
  app = createApp();
  await new Promise((r) => app.server.listen(0, '127.0.0.1', r));
  base = 'http://127.0.0.1:' + app.server.address().port;
});
test.after(() => { app.close(); fs.rmSync(dataDir, { recursive: true, force: true }); });

function client() {
  let cookie = '';
  const call = async (method, p, { json, headers = {}, body } = {}) => {
    const h = Object.assign({ 'X-MixDeck': '1' }, headers);
    if (cookie) h.Cookie = cookie;
    let payload = body;
    if (json !== undefined) { h['Content-Type'] = 'application/json'; payload = JSON.stringify(json); }
    const res = await fetch(base + p, { method, headers: h, body: payload });
    const sc = res.headers.getSetCookie ? res.headers.getSetCookie() : [];
    sc.forEach((c) => { cookie = /Max-Age=0/.test(c) ? '' : c.split(';')[0]; });
    const ct = res.headers.get('content-type') || '';
    const data = ct.includes('json') ? await res.json() : Buffer.from(await res.arrayBuffer());
    return { status: res.status, data, headers: res.headers };
  };
  return { call };
}
const mk = async (email, { fresh = false } = {}) => {
  const c = client(); const r = await c.call('POST', '/api/auth/signup', { json: { email, password: 'password123', name: email.split('@')[0], agree: true } }); assert.equal(r.status, 201);
  // accounts younger than 24 h do not count toward rankings; make test accounts "established" unless a test wants a fresh one
  if (!fresh) app.db.prepare('UPDATE users SET created_at = ? WHERE email = ?').run(Date.now() - 3 * 86400000, email);
  return c;
};
const META = { title: '첫 곡', artist: '테스트 아티스트', genre: 'pop', mood: '밝음', vocal: 'ai', lyrics: 'human', composition: 'mixed', tool: 'Suno', plan: 'paid_plan', rights: true };
const upload = (c, file, meta = {}, name = 'song.mp3') => c.call('POST', '/api/tracks', {
  headers: { 'X-Filename': encodeURIComponent(name), 'X-Meta': encodeURIComponent(JSON.stringify(Object.assign({}, META, meta))) },
  body: fs.readFileSync(file),
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

test('publishing needs login, honest AI disclosure, a commercial-use basis and rights consent', async () => {
  const anon = client();
  assert.equal((await upload(anon, mp3)).status, 401);
  const u = await mk('pub@example.com');
  const bad = async (meta, code, file = mp3, name) => { const r = await upload(u, file, meta, name); assert.equal(r.status, 400, code + ' -> ' + JSON.stringify(r.data)); assert.equal(r.data.error, code); };
  await bad({ plan: 'free_tier' }, 'free_tier');
  await bad({ plan: 'whatever' }, 'bad_plan');
  await bad({ rights: false }, 'rights_required');
  await bad({ vocal: undefined }, 'bad_origin');
  await bad({ genre: 'nope' }, 'bad_genre');
  await bad({ title: '  ' }, 'bad_title');
  await bad({}, 'bad_type', mp3, 'song.exe');
  await bad({}, 'too_short', short);
  assert.equal((await upload(u, big, {}, 'big.wav')).status, 413);
  assert.equal(fs.readdirSync(path.join(dataDir, 'tracks')).filter((f) => !f.startsWith('.')).length, 0, 'rejected uploads leave no files behind');
  const ok = await upload(u, mp3);
  assert.equal(ok.status, 201, JSON.stringify(ok.data));
  assert.equal(ok.data.track.vocal, 'ai');
  assert.equal(ok.data.track.mine, true);
  assert.ok(ok.data.track.duration > 9);
});

test('chart ranks by distinct listeners + likes, supports Range streaming, and hides unpublished tracks', async () => {
  const owner = await mk('own@example.com');
  const a = (await upload(owner, mp3, { title: 'A곡' })).data.track;
  const b = (await upload(owner, mp3, { title: 'B곡', genre: 'rock' })).data.track;
  const fan = await mk('fan@example.com');
  const anon = client();

  let list = (await anon.call('GET', '/api/tracks?sort=new')).data.tracks.map((t) => t.title);
  assert.ok(list.indexOf('B곡') < list.indexOf('A곡'), 'newest first');
  assert.deepEqual((await anon.call('GET', '/api/tracks?genre=rock')).data.tracks.map((t) => t.title), ['B곡']);
  assert.ok((await anon.call('GET', '/api/tracks?q=' + encodeURIComponent('A곡'))).data.tracks.some((t) => t.id === a.id));
  assert.equal((await anon.call('GET', '/api/tracks?q=' + encodeURIComponent('%'))).status, 200, 'wildcards are neutralised');

  // likes need login; the owner can't like their own track
  assert.equal((await anon.call('POST', '/api/tracks/' + b.id + '/like')).status, 401);
  await fan.call('POST', '/api/tracks/' + b.id + '/like');
  await owner.call('POST', '/api/tracks/' + a.id + '/like');
  const chart = (await fan.call('GET', '/api/tracks?sort=chart&period=week')).data.tracks;
  assert.equal(chart[0].id, b.id, 'liked track leads');
  assert.equal(chart[0].liked, true);
  assert.equal(chart.find((t) => t.id === a.id).likes, 0, 'own like ignored');
  await fan.call('DELETE', '/api/tracks/' + b.id + '/like');
  assert.equal((await fan.call('GET', '/api/tracks/' + b.id)).data.track.likes, 0);

  // streaming with Range
  const full = await anon.call('GET', '/api/tracks/' + a.id + '/stream');
  assert.equal(full.status, 200); assert.equal(full.headers.get('accept-ranges'), 'bytes');
  const part = await anon.call('GET', '/api/tracks/' + a.id + '/stream', { headers: { Range: 'bytes=0-99' } });
  assert.equal(part.status, 206); assert.equal(part.data.length, 100);
  assert.match(part.headers.get('content-range'), /^bytes 0-99\/\d+$/);
  assert.equal((await anon.call('GET', '/api/tracks/' + a.id + '/stream', { headers: { Range: 'bytes=99999999-' } })).status, 416);
});

test('a play counts only after real listening time, once per viewer per 6 h, never for the owner, token not replayable', async () => {
  const owner = await mk('o2@example.com');
  const t = (await upload(owner, mp3, { title: '재생곡' })).data.track;
  const l1 = await mk('l1@example.com'), l2 = await mk('l2@example.com');
  const start = async (c) => (await c.call('POST', '/api/tracks/' + t.id + '/play-start')).data;
  const s1 = await start(l1), s2 = await start(l2), so = await start(owner);
  assert.equal(s1.minSeconds, 5);
  const early = await l1.call('POST', '/api/tracks/' + t.id + '/play', { json: { token: s1.token } });
  assert.equal(early.status, 400); assert.equal(early.data.error, 'too_early');
  assert.equal((await l1.call('POST', '/api/tracks/' + t.id + '/play', { json: { token: 'garbage' } })).status, 400);
  assert.equal((await l2.call('POST', '/api/tracks/' + t.id + '/play', { json: { token: s1.token } })).status, 400, 'token is bound to its viewer');
  await sleep(5300);
  const ok1 = await l1.call('POST', '/api/tracks/' + t.id + '/play', { json: { token: s1.token } });
  assert.equal(ok1.data.counted, true);
  assert.equal((await l1.call('POST', '/api/tracks/' + t.id + '/play', { json: { token: s1.token } })).status, 400, 'replay rejected');
  assert.equal((await l2.call('POST', '/api/tracks/' + t.id + '/play', { json: { token: s2.token } })).data.counted, true);
  assert.equal((await owner.call('POST', '/api/tracks/' + t.id + '/play', { json: { token: so.token } })).data.counted, false);
  // same viewer again within 6 h: accepted but not counted twice
  const again = await start(l1);
  await sleep(5300);
  assert.equal((await l1.call('POST', '/api/tracks/' + t.id + '/play', { json: { token: again.token } })).data.counted, false);
  assert.equal((await l1.call('GET', '/api/tracks/' + t.id)).data.track.plays, 2);
});

test('reports: duplicates count once, enough distinct reporters hide the track, admin can restore or remove it', async () => {
  const owner = await mk('o3@example.com');
  const t = (await upload(owner, mp3, { title: '신고곡' })).data.track;
  const r = [await mk('r1@example.com'), await mk('r2@example.com'), await mk('r3@example.com')];
  const report = (c, reason = 'copyright') => c.call('POST', '/api/tracks/' + t.id + '/report', { json: { reason, message: '내 곡이에요' } });
  assert.equal((await report(r[0], 'bogus')).status, 400);
  assert.equal((await report(r[0])).status, 201);
  await report(r[0]); await report(r[0]);
  const anon = client();
  assert.equal((await anon.call('GET', '/api/tracks/' + t.id)).status, 200, 'one reporter (even 3 times) does not hide it');
  await report(r[1]);
  assert.equal((await report(r[2])).status, 201);
  assert.equal((await anon.call('GET', '/api/tracks/' + t.id)).status, 404, 'hidden for the public');
  assert.equal((await anon.call('GET', '/api/tracks/' + t.id + '/stream')).status, 404);
  assert.ok(!(await anon.call('GET', '/api/tracks?sort=new')).data.tracks.some((x) => x.id === t.id));
  const mine = (await owner.call('GET', '/api/me/tracks')).data.tracks.find((x) => x.id === t.id);
  assert.equal(mine.status, 'hidden');
  assert.equal((await owner.call('GET', '/api/tracks/' + t.id + '/stream')).status, 200, 'owner can still hear it');

  assert.equal((await r[0].call('GET', '/api/admin/reports')).status, 403);
  const admin = await mk('admin@example.com');
  const reps = (await admin.call('GET', '/api/admin/reports')).data.reports.filter((x) => x.trackId === t.id);
  assert.equal(reps.length, 3);
  assert.equal((await admin.call('PATCH', '/api/admin/tracks/' + t.id, { json: { status: 'published' } })).status, 200);
  assert.equal((await anon.call('GET', '/api/tracks/' + t.id)).status, 200);
  assert.equal((await admin.call('PATCH', '/api/admin/tracks/' + t.id, { json: { status: 'removed' } })).status, 200);
  assert.equal((await anon.call('GET', '/api/tracks/' + t.id)).status, 404);
  assert.ok(!fs.existsSync(path.join(dataDir, 'tracks', t.id)), 'file removed from disk');
});

test('owners can delete a track for good; others cannot; deleting the account removes every track file', async () => {
  const owner = await mk('o4@example.com'), other = await mk('x4@example.com');
  const t = (await upload(owner, mp3, { title: '삭제곡' })).data.track;
  const t2 = (await upload(owner, mp3, { title: '삭제곡2' })).data.track;
  assert.equal((await other.call('DELETE', '/api/tracks/' + t.id)).status, 404);
  assert.equal((await owner.call('DELETE', '/api/tracks/' + t.id)).status, 200);
  assert.equal((await client().call('GET', '/api/tracks/' + t.id)).status, 404);
  assert.ok(!fs.existsSync(path.join(dataDir, 'tracks', t.id)));
  const del = await owner.call('DELETE', '/api/me', { json: { password: 'password123' } });
  assert.equal(del.status, 200); assert.equal(del.data.tracksDeleted, 1);
  assert.ok(!fs.existsSync(path.join(dataDir, 'tracks', t2.id)));
});
