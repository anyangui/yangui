'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mixdeck-adm-'));
Object.assign(process.env, { DATA_DIR: dataDir, NODE_ENV: 'test', MIXDECK_SEPARATOR: 'stub', ADMIN_EMAILS: 'boss@example.com', SIGNUPS_PER_HOUR: '1000', MAIL_TRANSPORT: 'memory', PUBLIC_URL: 'https://mixdeck.example', ANTHROPIC_API_KEY: 'x' });
let app, base, admin;
const mp3 = path.join(dataDir, 's.mp3');
function client() {
  let cookie = '';
  return async (method, p, json, extra = {}) => {
    const h = Object.assign({ 'X-MixDeck': '1' }, extra.headers); if (cookie) h.Cookie = cookie;
    let body = extra.body; if (json !== undefined && json !== null) { h['Content-Type'] = 'application/json'; body = JSON.stringify(json); }
    const res = await fetch(base + p, { method, headers: h, body });
    res.headers.getSetCookie().forEach((c) => { cookie = /Max-Age=0/.test(c) ? '' : c.split(';')[0]; });
    let data = {}; try { data = await res.json(); } catch (e) { /* not json */ }
    return { status: res.status, data };
  };
}
const PW = 'password123';
const mk = async (email) => { const c = client(); const r = await c('POST', '/api/auth/signup', { email, password: PW, name: email.split('@')[0], agree: true }); assert.equal(r.status, 201, JSON.stringify(r.data)); c.id = r.data.user.id; return c; };
const META = { artist: 'a', genre: 'pop', vocal: 'ai', lyrics: 'ai', composition: 'ai', plan: 'paid_plan', rights: true };
const publish = (c, title) => c('POST', '/api/tracks', null, { headers: { 'X-Filename': 's.mp3', 'X-Meta': encodeURIComponent(JSON.stringify({ ...META, title })) }, body: fs.readFileSync(mp3) });
const mailsTo = (to) => app.mailer.outbox.filter((m) => m.to === to);
const logHas = async (action, target) => (await admin('GET', '/api/admin/log')).data.entries.some((e) => e.action === action && (!target || e.target === target));
test.before(async () => {
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'sine=frequency=440:duration=10', mp3]);
  app = require('../src/index.js').createApp();
  await new Promise((r) => app.server.listen(0, '127.0.0.1', r));
  base = 'http://127.0.0.1:' + app.server.address().port;
  admin = await mk('boss@example.com');
});
test.after(() => { app.close(); fs.rmSync(dataDir, { recursive: true, force: true }); });

test('every admin endpoint refuses visitors and ordinary members', async () => {
  const m = await mk('plain@example.com'), anon = client();
  const list = [['GET', 'stats'], ['GET', 'overview'], ['GET', 'usage'], ['GET', 'users'], ['GET', 'users/1'], ['PATCH', 'users/1'], ['POST', 'users/1/logout'], ['POST', 'users/1/mail'], ['DELETE', 'users/1'], ['GET', 'inquiries'], ['PATCH', 'inquiries/1'], ['POST', 'inquiries/1/reply'], ['DELETE', 'inquiries/1'], ['GET', 'jobs'], ['DELETE', 'jobs/x'], ['GET', 'notices'], ['POST', 'notices'], ['PATCH', 'notices/1'], ['DELETE', 'notices/1'], ['GET', 'settings'], ['PATCH', 'settings'], ['GET', 'log'], ['GET', 'tracks'], ['PATCH', 'tracks/x'], ['GET', 'reports'], ['GET', 'suspicious']];
  for (const [method, p] of list) {
    assert.equal((await anon(method, '/api/admin/' + p, method === 'GET' ? undefined : {})).status, 401, method + ' ' + p);
    assert.equal((await m(method, '/api/admin/' + p, method === 'GET' ? undefined : {})).status, 403, method + ' ' + p);
  }
});

test('member list: search, filters, paging, export; detail shows everything and the viewing is logged', async () => {
  const a = await mk('zeta1@example.com'); await mk('zeta2@example.com');
  await publish(a, 'zeta song');
  let r = (await admin('GET', '/api/admin/users?q=zeta&limit=1')).data; assert.equal(r.total, 2); assert.equal(r.users.length, 1);
  assert.equal((await admin('GET', '/api/admin/users?q=%25')).data.total, (await admin('GET', '/api/admin/users')).data.total, 'a bare wildcard is not a filter');
  assert.ok((await admin('GET', '/api/admin/users?filter=admin')).data.users.every((u) => u.role === 'admin'));
  assert.equal((await admin('GET', '/api/admin/users?q=zeta1')).data.users[0].tracks, 1);
  await a('POST', '/api/inquiries', { category: 'bug', message: '안 돼요 도와주세요' });
  const d = (await admin('GET', '/api/admin/users/' + a.id)).data;
  assert.equal(d.tracks.length, 1); assert.equal(d.inquiries.length, 1); assert.equal(d.user.sessions, 1); assert.ok(d.activity.length);
  assert.ok(!/pass_hash|pass_salt|"ip"/.test(JSON.stringify(d)), 'no secrets or addresses');
  assert.ok(await logHas('member_viewed', 'zeta1@example.com'));
  await admin('GET', '/api/admin/users?export=1'); assert.ok(await logHas('members_exported'));
});

test('member actions: note, personal quota, sign-out, mails, role and delete need the admin password', async () => {
  const m = await mk('act@example.com'), P = '/api/admin/users/' + m.id;
  assert.equal((await admin('PATCH', P, { note: '메모', jobsPerDay: 0 })).status, 200);
  let d = (await admin('GET', P)).data.user; assert.equal(d.note, '메모'); assert.equal(d.jobsPerDay, 0);
  const wav = path.join(dataDir, 'a.wav'); execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'sine=duration=1', wav]);
  const up = (c) => c('POST', '/api/jobs', null, { headers: { 'X-Filename': 'a.wav', 'X-Retention': 'once' }, body: fs.readFileSync(wav) });
  assert.equal((await up(m)).data.error, 'daily_limit', 'a personal limit of 0 blocks separation');
  assert.equal((await admin('PATCH', P, { jobsPerDay: 5000 })).status, 400);
  assert.ok(!JSON.stringify((await m('GET', '/api/me')).data).includes('메모'), 'the member never sees the note');

  const before = mailsTo('act@example.com').length;
  assert.equal((await admin('POST', P + '/mail', { kind: 'verify' })).status, 200);
  assert.equal((await admin('POST', P + '/mail', { kind: 'reset' })).status, 200);
  assert.equal((await admin('POST', P + '/mail', { kind: 'spam' })).status, 400);
  assert.equal(mailsTo('act@example.com').length, before + 2);
  await admin('POST', P + '/logout', {}); assert.equal((await m('GET', '/api/me')).data.user, null);

  assert.equal((await admin('PATCH', P, { role: 'admin' })).status, 401);
  assert.equal((await admin('PATCH', P, { role: 'admin', password: 'wrong-one' })).status, 401);
  assert.equal((await admin('PATCH', P, { role: 'admin', password: PW })).status, 200);
  assert.equal((await admin('PATCH', P, { blocked: true })).status, 400, 'admins are protected from blocking');
  const second = client(); await second('POST', '/api/auth/login', { email: 'act@example.com', password: PW });
  assert.equal((await second('PATCH', '/api/admin/users/' + admin.id, { role: 'user', password: PW })).status, 400, 'an ADMIN_EMAILS admin cannot be demoted from the page');
  assert.equal((await admin('PATCH', '/api/admin/users/' + admin.id, { role: 'user', password: PW })).status, 400, 'nor yourself');
  assert.equal((await admin('PATCH', P, { role: 'user', password: PW })).status, 200);

  await second('POST', '/api/auth/login', { email: 'act@example.com', password: PW }); const t = (await publish(second, 'bye')).data.track;
  assert.equal((await admin('DELETE', P, { password: PW, confirmEmail: 'other@example.com' })).status, 400);
  assert.equal((await admin('DELETE', P, { password: 'nope', confirmEmail: 'act@example.com' })).status, 401);
  assert.equal((await admin('DELETE', P, { password: PW, confirmEmail: 'ACT@example.com' })).data.tracksDeleted, 1);
  assert.ok(!fs.existsSync(path.join(dataDir, 'tracks', t.id)));
  assert.equal((await admin('GET', P)).status, 404); assert.ok(await logHas('member_deleted', 'act@example.com'));
});

test('tracks: list, feature, hide with a reason mailed to the owner, hidden tracks lose the recommendation', async () => {
  const o = await mk('owner@example.com'); const t = (await publish(o, '추천곡')).data.track, P = '/api/admin/tracks/' + t.id;
  assert.equal((await admin('GET', '/api/admin/tracks?q=owner@')).data.total, 1);
  const featured = async () => (await client()('GET', '/api/tracks?sort=featured')).data.tracks.map((x) => x.id);
  assert.deepEqual(await featured(), []);
  await admin('PATCH', P, { featured: true }); assert.deepEqual(await featured(), [t.id]);
  assert.equal((await admin('GET', '/api/admin/tracks?status=featured')).data.total, 1);
  const r = await admin('PATCH', P, { status: 'hidden', reason: '권리 확인 필요', notify: true });
  assert.equal(r.data.notified, true); assert.match(mailsTo('owner@example.com').pop().text, /권리 확인 필요/);
  assert.equal((await admin('PATCH', P, { featured: true })).status, 400, 'a hidden track cannot be recommended');
  await admin('PATCH', P, { status: 'published' }); assert.deepEqual(await featured(), []);
});

test('inquiries: filter, note, reply by mail, delete', async () => {
  await client()('POST', '/api/inquiries', { email: 'ask@example.com', category: 'business', message: '제휴 문의입니다' });
  const find = async (s) => (await admin('GET', '/api/admin/inquiries?q=ask@&status=' + s)).data.inquiries[0];
  const i = await find('new'); assert.ok(i); const P = '/api/admin/inquiries/' + i.id;
  await admin('PATCH', P, { note: '중요' }); assert.equal((await find('new')).note, '중요', 'saving a note keeps the status');
  assert.equal((await admin('POST', P + '/reply', { text: '' })).status, 400);
  assert.equal((await admin('POST', P + '/reply', { text: '안녕하세요, 답변드립니다.' })).status, 200);
  const mail = mailsTo('ask@example.com').pop(); assert.match(mail.text, /답변드립니다/); assert.match(mail.text, /제휴 문의입니다/); assert.ok(!mail.text.includes('중요'));
  assert.equal((await find('done')).reply, '안녕하세요, 답변드립니다.');
  assert.equal((await admin('DELETE', P, {})).status, 200); assert.equal((await admin('PATCH', P, { status: 'read' })).status, 404);
});

test('settings take effect at once and survive a restart; bad values change nothing', async () => {
  const set = (o) => admin('PATCH', '/api/admin/settings', o);
  for (const bad of [{}, { nope: true }, { signupOpen: 'false' }, { maxJobsPerDay: 0 }, { maxJobsPerDay: 2.5 }, { signupOpen: false, maxJobsPerDay: -1 }, { __proto__x: 1 }, { constructor: true }]) assert.equal((await set(bad)).status, 400, JSON.stringify(bad));
  assert.equal((await admin('GET', '/api/admin/settings')).data.settings.signupOpen, true);
  const m = await mk('setting@example.com');
  await set({ signupOpen: false, separationOpen: false, chartUploadOpen: false, assistantOpen: false });
  const h = (await client()('GET', '/api/health')).data;
  assert.deepEqual([h.signupOpen, h.separation.available, h.chartUploadOpen, h.assistant.available], [false, false, false, false]);
  assert.equal((await client()('POST', '/api/auth/signup', { email: 'late@example.com', password: PW, agree: true })).data.error, 'signup_closed');
  assert.equal((await m('POST', '/api/jobs', null, { headers: { 'X-Filename': 'a.wav', 'X-Retention': 'once' }, body: 'x' })).data.error, 'separation_closed');
  assert.equal((await publish(m, 'x')).data.error, 'chart_closed');
  assert.equal((await m('POST', '/api/assistant', { message: 'hi', state: {} })).data.error, 'assistant_unavailable');
  const { createSettings } = require('../src/settings.js'); assert.equal(createSettings(app.db).get('signupOpen'), false, 'stored, not only in memory');
  await set({ signupOpen: true, separationOpen: true, chartUploadOpen: true, assistantOpen: true, maxTrackUploadsPerDay: 1 });
  assert.equal((await publish(m, 'one')).status, 201); assert.equal((await publish(m, 'two')).data.error, 'daily_limit');
});

test('notices: shown in health while active and not expired', async () => {
  const live = async () => (await client()('GET', '/api/health')).data.notices.map((n) => n.title);
  assert.equal((await admin('POST', '/api/admin/notices', { title: '' })).status, 400);
  assert.equal((await admin('POST', '/api/admin/notices', { title: 'x', endsAt: 1 })).status, 400);
  await admin('POST', '/api/admin/notices', { title: '점검 안내', body: '<b>10시</b>', level: 'warn' });
  await admin('POST', '/api/admin/notices', { title: '곧 끝남', endsAt: Date.now() + 60000 });
  assert.deepEqual(await live(), ['곧 끝남', '점검 안내']);
  app.db.prepare("UPDATE notices SET ends_at = 1 WHERE title = '곧 끝남'").run(); assert.deepEqual(await live(), ['점검 안내']);
  const id = (await admin('GET', '/api/admin/notices')).data.notices.find((n) => n.title === '점검 안내').id;
  await admin('PATCH', '/api/admin/notices/' + id, { active: false }); assert.deepEqual(await live(), []);
  assert.equal((await admin('DELETE', '/api/admin/notices/' + id, {})).status, 200); assert.equal((await admin('DELETE', '/api/admin/notices/' + id, {})).status, 404);
});

test('dashboard numbers match what happened', async () => {
  const o = (await admin('GET', '/api/admin/overview')).data, users = (await admin('GET', '/api/admin/users')).data.total;
  assert.equal(o.totals.users, users); assert.equal(o.days.length, 30);
  assert.equal(o.series.signups[29], app.db.prepare('SELECT COUNT(*) AS n FROM users').get().n, 'everyone signed up today');
  assert.equal(o.week.signups.now, o.series.signups.slice(23).reduce((a, b) => a + b, 0));
  assert.equal(o.system.mail, true); assert.ok(o.system.disk.freeBytes > 0);
});

test('the admin console files are only handed to admins', async () => {
  const m = await mk('looker@example.com'); let mc = '', ac = '';
  const login = async (email) => (await fetch(base + '/api/auth/login', { method: 'POST', headers: { 'X-MixDeck': '1', 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password: PW }) })).headers.getSetCookie()[0].split(';')[0];
  mc = await login('looker@example.com'); ac = await login('boss@example.com');
  const get = (p, cookie) => fetch(base + p, { redirect: 'manual', headers: cookie ? { Cookie: cookie } : {} });
  let r = await get('/admin.html'); assert.equal(r.status, 302); assert.equal(r.headers.get('location'), '/login.html?next=admin.html'); assert.equal(await r.text(), '');
  r = await get('/admin.html', mc); assert.equal(r.status, 302); assert.equal(r.headers.get('location'), '/account.html');
  for (const c of ['', mc]) assert.equal((await get('/admin.js', c)).status, 404);
  for (const p of ['/admin.html', '/admin.js']) { r = await get(p, ac); assert.equal(r.status, 200); assert.match(r.headers.get('cache-control'), /no-store/); }
  for (const p of ['/%61dmin.js', '/./admin.js', '/ADMIN.js', '/admin.js/']) assert.notEqual((await get(p, mc)).status, 200, p);
  assert.equal(m.id > 0, true);
});

test('members see their own inquiries with answers, never notes or other people\'s', async () => {
  const a = await mk('asker@example.com'), b = await mk('other@example.com');
  assert.equal((await client()('GET', '/api/me/inquiries')).status, 401);
  await a('POST', '/api/inquiries', { category: 'bug', message: '내 문의입니다' });
  await client()('POST', '/api/inquiries', { email: 'asker@example.com', category: 'bug', message: '남이 내 이메일로 보낸 문의' });
  const i = (await admin('GET', '/api/admin/inquiries?q=내 문의입니다')).data.inquiries[0];
  await admin('PATCH', '/api/admin/inquiries/' + i.id, { note: '내부메모' });
  assert.equal((await admin('POST', '/api/admin/inquiries/' + i.id + '/reply', { text: '답변입니다' })).data.mailed, true);
  const r = (await a('GET', '/api/me/inquiries')).data;
  assert.equal(r.inquiries.length, 1, 'only what was sent while logged in'); assert.equal(r.inquiries[0].reply, '답변입니다'); assert.ok(!JSON.stringify(r).includes('내부메모'));
  assert.deepEqual((await b('GET', '/api/me/inquiries')).data.inquiries, []);
});

test('without mail a member can still be answered on the site, a visitor cannot', async () => {
  const a = await mk('nomail@example.com'), real = app.mailer.available;
  await a('POST', '/api/inquiries', { category: 'bug', message: '메일 없는 문의' });
app.db.prepare("INSERT INTO inquiries (email, category, message, created_at) VALUES ('v@example.com', 'bug', '방문자 메일 없는 문의', ?)").run(Date.now()); // direct: the per-address form limit is used up by now
  const list = (await admin('GET', '/api/admin/inquiries?q=메일 없는')).data.inquiries;
  app.mailer.available = () => false;
  try {
    const mine = list.find((i) => i.email === 'nomail@example.com'), visitor = list.find((i) => i.email === 'v@example.com');
    assert.equal((await admin('POST', '/api/admin/inquiries/' + mine.id + '/reply', { text: '사이트 답변' })).data.mailed, false);
    assert.equal((await admin('POST', '/api/admin/inquiries/' + visitor.id + '/reply', { text: '사이트 답변' })).status, 503);
  } finally { app.mailer.available = real; }
  assert.equal((await a('GET', '/api/me/inquiries')).data.inquiries[0].reply, '사이트 답변'); assert.equal(mailsTo('nomail@example.com').filter((m) => /답변/.test(m.subject)).length, 0);
});

test('the reason for hiding a track is shown to its owner only', async () => {
  const o = await mk('hid@example.com'), x = await mk('nosy@example.com'); const t = (await publish(o, '숨긴 곡')).data.track;
  await admin('PATCH', '/api/admin/tracks/' + t.id, { status: 'hidden', reason: '권리 확인' });
  assert.equal((await o('GET', '/api/me/tracks')).data.tracks[0].hideReason, '권리 확인');
  assert.ok(!JSON.stringify((await x('GET', '/api/tracks/' + t.id)).data).includes('권리 확인'));
  await admin('PATCH', '/api/admin/tracks/' + t.id, { status: 'published' });
  assert.ok(!JSON.stringify((await o('GET', '/api/me/tracks')).data).includes('권리 확인'), 'cleared when published again');
});
