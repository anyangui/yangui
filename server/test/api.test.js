'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mixdeck-test-'));
process.env.DATA_DIR = dataDir;
process.env.MIXDECK_SEPARATOR = 'stub';
process.env.ADMIN_EMAILS = 'admin@example.com';
process.env.MAX_UPLOAD_MB = '5';
process.env.MAX_JOBS_PER_DAY = '4';
process.env.NODE_ENV = 'test';
process.env.SIGNUPS_PER_HOUR = '1000';
process.env.MAIL_TRANSPORT = 'memory';
const { createApp } = require('../src/index.js');

let app, base;
const sample = path.join(dataDir, 'sample.wav');

test.before(async () => {
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'sine=frequency=440:duration=3', '-f', 'lavfi', '-i', 'anoisesrc=d=3:a=0.05', '-filter_complex', '[0][1]amix=inputs=2,aformat=channel_layouts=stereo', sample]);
  app = createApp();
  await new Promise((r) => app.server.listen(0, '127.0.0.1', r));
  base = 'http://127.0.0.1:' + app.server.address().port;
  app.jobs.start();
});
test.after(() => { app.close(); fs.rmSync(dataDir, { recursive: true, force: true }); });

// minimal cookie-jar client
function client() {
  let cookie = '';
  const call = async (method, p, { json, headers = {}, body, noCsrf } = {}) => {
    const h = Object.assign({}, headers);
    if (!noCsrf) h['X-MixDeck'] = '1';
    if (cookie) h.Cookie = cookie;
    let payload = body;
    if (json !== undefined) { h['Content-Type'] = 'application/json'; payload = JSON.stringify(json); }
    const res = await fetch(base + p, { method, headers: h, body: payload, redirect: 'manual' });
    const sc = res.headers.getSetCookie ? res.headers.getSetCookie() : [];
    sc.forEach((c) => { const kv = c.split(';')[0]; if (/Max-Age=0/.test(c)) cookie = ''; else cookie = kv; });
    const ct = res.headers.get('content-type') || '';
    const data = ct.includes('json') ? await res.json() : Buffer.from(await res.arrayBuffer());
    return { status: res.status, data, headers: res.headers };
  };
  return { call, get cookie() { return cookie; } };
}
const signup = async (c, email, name = 'Tester') => c.call('POST', '/api/auth/signup', { json: { email, password: 'correct horse battery', name, agree: true } });
const waitJob = async (c, id, ms = 60000) => {
  const t0 = Date.now();
  for (;;) {
    const r = await c.call('GET', '/api/jobs/' + id);
    if (r.data.job.status === 'done' || r.data.job.status === 'failed') return r.data.job;
    if (Date.now() - t0 > ms) throw new Error('job timeout');
    await new Promise((r2) => setTimeout(r2, 100));
  }
};
const uploadJob = (c, retention, name = 'My Song 한글.wav') => c.call('POST', '/api/jobs', {
  headers: { 'X-Filename': encodeURIComponent(name), 'X-Retention': retention, 'Content-Type': 'application/octet-stream' },
  body: fs.readFileSync(sample),
});

test('health reports engine and limits', async () => {
  const c = client();
  const r = await c.call('GET', '/api/health');
  assert.equal(r.status, 200);
  assert.equal(r.data.separation.available, true);
  assert.equal(r.data.separation.engine, 'stub');
  assert.equal(r.data.limits.retentionHours, 24);
});

test('signup validation, session, csrf guard, logout', async () => {
  const c = client();
  assert.equal((await c.call('POST', '/api/auth/signup', { json: { email: 'bad', password: 'x', agree: true } })).status, 400);
  assert.equal((await c.call('POST', '/api/auth/signup', { json: { email: 'a@example.com', password: 'longenough1', agree: false } })).data.error, 'must_agree');
  const ok = await signup(c, 'a@example.com');
  assert.equal(ok.status, 201);
  assert.equal(ok.data.user.role, 'user');
  assert.ok(!('pass_hash' in ok.data.user));
  assert.match(c.cookie, /^mxd_sid=/);
  assert.equal((await c.call('GET', '/api/me')).data.user.email, 'a@example.com');
  assert.equal((await signup(client(), 'a@example.com')).status, 409);
  assert.equal((await c.call('POST', '/api/auth/logout', { noCsrf: true })).status, 403); // csrf header required
  await c.call('POST', '/api/auth/logout');
  assert.equal((await c.call('GET', '/api/me')).data.user, null);
});

test('login rejects bad credentials with the same error for unknown email and wrong password', async () => {
  const c = client();
  await signup(c, 'login@example.com');
  const a = await client().call('POST', '/api/auth/login', { json: { email: 'login@example.com', password: 'wrong password' } });
  const b = await client().call('POST', '/api/auth/login', { json: { email: 'nobody@example.com', password: 'wrong password' } });
  assert.equal(a.status, 401);
  assert.deepEqual(a.data, b.data);
  const ok = await client().call('POST', '/api/auth/login', { json: { email: 'login@example.com', password: 'correct horse battery' } });
  assert.equal(ok.status, 200);
});

test('inquiry works anonymously, validates input, and is visible only to admins', async () => {
  const anon = client();
  assert.equal((await anon.call('POST', '/api/inquiries', { json: { email: 'x', message: 'hello there', category: 'bug' } })).status, 400);
  assert.equal((await anon.call('POST', '/api/inquiries', { json: { email: 'q@example.com', message: 'ok', category: 'bug' } })).status, 400);
  const r = await anon.call('POST', '/api/inquiries', { json: { email: 'q@example.com', message: '업로드가 안 돼요 확인 부탁드려요', category: 'bug', name: 'Q' } });
  assert.equal(r.status, 201);
  const user = client(); await signup(user, 'plain@example.com');
  assert.equal((await user.call('GET', '/api/admin/inquiries')).status, 403);
  assert.equal((await anon.call('GET', '/api/admin/inquiries')).status, 401);
  const admin = client(); const a = await signup(admin, 'admin@example.com');
  assert.equal(a.data.user.role, 'admin');
  const list = await admin.call('GET', '/api/admin/inquiries');
  assert.equal(list.data.inquiries[0].message.startsWith('업로드가'), true);
  assert.equal((await admin.call('PATCH', '/api/admin/inquiries/' + list.data.inquiries[0].id, { json: { status: 'done' } })).status, 200);
  const stats = await admin.call('GET', '/api/admin/stats');
  assert.ok(stats.data.users >= 3);
});

test('separation job (retention=once): input deleted right after the job, stems valid, ack deletes everything, audit proves it', async () => {
  const c = client(); await signup(c, 'once@example.com');
  const up = await uploadJob(c, 'once');
  assert.equal(up.status, 202, JSON.stringify(up.data));
  const job = await waitJob(c, up.data.job.id);
  assert.equal(job.status, 'done', job.error);
  assert.deepEqual(job.stems.map((s) => s.name).sort(), ['bass.flac', 'drums.flac', 'other.flac', 'vocals.flac']);
  const files = (await c.call('GET', '/api/files')).data.files;
  assert.equal(files.filter((f) => f.kind === 'upload').length, 0, 'original upload must be gone after the job');
  const stem = job.stems.find((s) => s.name === 'vocals.flac');
  const dl = await c.call('GET', '/api/files/' + stem.id + '/download');
  assert.equal(dl.status, 200);
  assert.match(dl.headers.get('content-disposition'), /vocals\.flac/);
  const tmp = path.join(dataDir, 'dl.flac'); fs.writeFileSync(tmp, dl.data);
  const probe = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=codec_name,channels', '-of', 'csv=p=0', tmp]).toString().trim();
  assert.match(probe, /flac/);
  const ack = await c.call('POST', '/api/jobs/' + job.id + '/ack');
  assert.equal(ack.data.deleted, 4);
  assert.equal((await c.call('GET', '/api/files')).data.files.length, 0);
  assert.equal((await c.call('GET', '/api/files/' + stem.id + '/download')).status, 404);
  const audit = (await c.call('GET', '/api/audit')).data.entries.map((e) => e.action);
  assert.ok(audit.includes('input_deleted_after_job'));
  assert.ok(audit.includes('deleted_after_download'));
});

test('retention=24h keeps files until the user deletes them; hard expiry purges the rest', async () => {
  const c = client(); await signup(c, 'keep@example.com');
  const up = await uploadJob(c, '24h');
  const job = await waitJob(c, up.data.job.id);
  assert.equal((await c.call('POST', '/api/jobs/' + job.id + '/ack')).data.deleted, 0);
  assert.equal((await c.call('GET', '/api/files')).data.files.length, 4);
  const [first, ...rest] = job.stems;
  assert.equal((await c.call('DELETE', '/api/files/' + first.id)).status, 200);
  assert.equal((await c.call('GET', '/api/files')).data.files.length, 3);
  // force expiry on the remaining files, then run the purge the server runs every 5 minutes
  app.db.prepare('UPDATE files SET expires_at = ? WHERE user_id = (SELECT id FROM users WHERE email = ?)').run(Date.now() - 1000, 'keep@example.com');
  const { createStorage } = require('../src/storage.js');
  assert.equal(createStorage(app.db).purgeExpired(), 3);
  assert.equal((await c.call('GET', '/api/files')).data.files.length, 0);
  const audit = (await c.call('GET', '/api/audit')).data.entries.map((e) => e.action);
  assert.ok(audit.includes('expired_deleted') && audit.includes('user_deleted'));
});

test('users cannot touch each other\'s files or jobs; anonymous gets 401', async () => {
  const a = client(), b = client(); await signup(a, 'ua@example.com'); await signup(b, 'ub@example.com');
  const job = await waitJob(a, (await uploadJob(a, '24h')).data.job.id);
  const id = job.stems[0].id;
  assert.equal((await b.call('GET', '/api/files/' + id + '/download')).status, 404);
  assert.equal((await b.call('DELETE', '/api/files/' + id)).status, 404);
  assert.equal((await b.call('GET', '/api/jobs/' + job.id)).status, 404);
  assert.equal((await client().call('GET', '/api/files')).status, 401);
  assert.equal((await client().call('POST', '/api/jobs', { headers: { 'X-Filename': 'a.wav', 'X-Retention': 'once' }, body: Buffer.from('x') })).status, 401);
  await a.call('DELETE', '/api/files'); // bulk delete my data
  assert.equal((await a.call('GET', '/api/files')).data.files.length, 0);
});

test('upload validation: type, retention choice, size, non-audio content, one active job, daily limit', async () => {
  const c = client(); await signup(c, 'val@example.com');
  const bad = (name, retention, body = fs.readFileSync(sample)) => c.call('POST', '/api/jobs', { headers: { 'X-Filename': name, 'X-Retention': retention }, body });
  assert.equal((await bad('x.exe', 'once')).data.error, 'bad_type');
  assert.equal((await bad('x.wav', 'forever')).data.error, 'bad_retention');
  assert.equal((await bad('x.wav', 'once', Buffer.from('this is not audio at all'))).data.error, 'bad_audio');
  assert.equal((await bad('x.wav', 'once', Buffer.alloc(6 * 1024 * 1024))).data.error, 'too_large');
  assert.equal((await c.call('GET', '/api/files')).data.files.length, 0, 'rejected uploads leave nothing behind');
  const first = await bad('a.wav', 'once');
  assert.equal(first.status, 202);
  assert.equal((await bad('b.wav', 'once')).data.error, 'job_active');
  await waitJob(c, first.data.job.id);
  for (let i = 0; i < 3; i++) await waitJob(c, (await bad('c' + i + '.wav', 'once')).data.job.id);
  assert.equal((await bad('d.wav', 'once')).data.error, 'daily_limit');
});

test('account deletion removes the user, their files and sessions', async () => {
  const c = client(); await signup(c, 'bye@example.com');
  await waitJob(c, (await uploadJob(c, '24h')).data.job.id);
  assert.equal((await c.call('DELETE', '/api/me', { json: { password: 'nope nope nope' } })).status, 401);
  const r = await c.call('DELETE', '/api/me', { json: { password: 'correct horse battery' } });
  assert.equal(r.data.filesDeleted, 4);
  assert.equal(app.db.prepare("SELECT COUNT(*) AS n FROM users WHERE email = 'bye@example.com'").get().n, 0);
  assert.equal((await c.call('GET', '/api/me')).data.user, null);
  assert.equal((await client().call('POST', '/api/auth/login', { json: { email: 'bye@example.com', password: 'correct horse battery' } })).status, 401);
});

test('static files: site pages are public, server code / dotfiles / traversal are not', async () => {
  const c = client();
  assert.equal((await c.call('GET', '/')).status, 200);
  assert.equal((await c.call('GET', '/styles.css')).status, 200);
  for (const p of ['/server/package.json', '/.git/config', '/../package.json', '/%2e%2e/package.json', '/data/mixdeck.sqlite', '/build-studio.js/../x']) {
    const r = await c.call('GET', p);
    assert.equal(r.status, 404, p);
  }
});
