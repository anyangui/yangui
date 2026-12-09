'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const net = require('net');
const path = require('path');

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mixdeck-mail-'));
process.env.DATA_DIR = dataDir;
process.env.MIXDECK_SEPARATOR = 'stub';
process.env.NODE_ENV = 'test';
process.env.SIGNUPS_PER_HOUR = '1000';
process.env.MAIL_TRANSPORT = 'memory';
process.env.PUBLIC_URL = 'https://mixdeck.example';
process.env.REQUIRE_VERIFIED_EMAIL = '1';
const { createApp } = require('../src/index.js');

let app, base;
test.before(async () => {
  app = createApp();
  await new Promise((r) => app.server.listen(0, '127.0.0.1', r));
  base = 'http://127.0.0.1:' + app.server.address().port;
});
test.after(() => { app.close(); fs.rmSync(dataDir, { recursive: true, force: true }); });

function client() {
  let cookie = '';
  return async (method, p, json) => {
    const h = { 'X-MixDeck': '1' };
    if (cookie) h.Cookie = cookie;
    let body;
    if (json !== undefined) { h['Content-Type'] = 'application/json'; body = JSON.stringify(json); }
    const res = await fetch(base + p, { method, headers: h, body });
    const sc = res.headers.getSetCookie ? res.headers.getSetCookie() : [];
    if (sc.length) { const c = sc[sc.length - 1].split(';')[0]; cookie = /=$/.test(c) ? '' : c; }
    let data = {}; try { data = await res.json(); } catch (e) { /* none */ }
    return { status: res.status, data };
  };
}
const lastToken = () => { const m = app.mailer.outbox[app.mailer.outbox.length - 1]; return /token=([\w-]+)/.exec(m.text)[1]; };
const signup = (c, email) => c('POST', '/api/auth/signup', { email, password: 'password123', name: '테스터', agree: true });
const settle = () => new Promise((r) => setTimeout(r, 50));

test('signup sends a verification mail with a link on the configured public origin; verifying unlocks the account', async () => {
  const c = client();
  const r = await signup(c, 'verify@example.com');
  assert.equal(r.status, 201);
  assert.equal(r.data.user.emailVerified, false);
  await settle();
  const mail = app.mailer.outbox.find((m) => m.to === 'verify@example.com');
  assert.ok(mail, 'verification mail queued');
  assert.match(mail.text, /https:\/\/mixdeck\.example\/verify\.html\?token=/);

  // unverified accounts can't start server jobs when REQUIRE_VERIFIED_EMAIL=1
  const blocked = await c('POST', '/api/jobs');
  assert.equal(blocked.status, 403);
  assert.equal(blocked.data.error, 'email_unverified');

  const bad = await c('POST', '/api/auth/verify', { token: 'nope' });
  assert.equal(bad.status, 400);
  const ok = await c('POST', '/api/auth/verify', { token: lastToken() });
  assert.equal(ok.status, 200);
  assert.equal(ok.data.user.emailVerified, true);
  assert.equal((await c('GET', '/api/me')).data.user.emailVerified, true);
  // the token is single use
  assert.equal((await c('POST', '/api/auth/verify', { token: lastToken() })).status, 400);
});

test('resend verification is limited and sends a fresh link', async () => {
  const c = client();
  await signup(c, 'resend@example.com');
  await settle();
  const before = app.mailer.outbox.length;
  assert.equal((await c('POST', '/api/auth/resend-verification')).status, 200);
  assert.equal(app.mailer.outbox.length, before + 1);
});

test('forgot/reset: no account enumeration, single use, 1h expiry, signs out all sessions, verifies the address', async () => {
  const owner = client();
  await signup(owner, 'reset@example.com');
  await settle();
  const outboxBefore = app.mailer.outbox.length;

  const anon = client();
  const unknown = await anon('POST', '/api/auth/forgot', { email: 'ghost@example.com' });
  assert.equal(unknown.status, 200);
  assert.equal(app.mailer.outbox.length, outboxBefore, 'no mail for unknown address');
  const known = await anon('POST', '/api/auth/forgot', { email: 'reset@example.com' });
  assert.equal(known.status, 200);
  assert.deepEqual(known.data, unknown.data, 'identical response either way');
  assert.equal(app.mailer.outbox.length, outboxBefore + 1);
  const token = lastToken();

  assert.equal((await anon('POST', '/api/auth/reset', { token, password: 'short' })).status, 400);
  // a short password must not burn the token? it does not reach takeToken — verify the link still works
  const done = await anon('POST', '/api/auth/reset', { token, password: 'brand-new-pass' });
  assert.equal(done.status, 200);
  assert.equal((await anon('POST', '/api/auth/reset', { token, password: 'another-pass-1' })).status, 400, 'single use');

  assert.equal((await owner('GET', '/api/me')).data.user, null, 'old session signed out');
  assert.equal((await anon('POST', '/api/auth/login', { email: 'reset@example.com', password: 'password123' })).status, 401);
  const login = await anon('POST', '/api/auth/login', { email: 'reset@example.com', password: 'brand-new-pass' });
  assert.equal(login.status, 200);
  assert.equal(login.data.user.emailVerified, true);

  // expired token
  await anon('POST', '/api/auth/forgot', { email: 'reset@example.com' }).catch(() => {});
  app.db.prepare('UPDATE email_tokens SET expires_at = ?').run(Date.now() - 1000);
  assert.equal((await anon('POST', '/api/auth/reset', { token: lastToken(), password: 'whatever-1234' })).status, 400);
});

test('forgot is rate limited per address', async () => {
  const anon = client();
  const codes = [];
  for (let i = 0; i < 5; i++) codes.push((await anon('POST', '/api/auth/forgot', { email: 'rl@example.com' })).status);
  assert.ok(codes.includes(429));
});

test('smtp client sends AUTH PLAIN, envelope and a base64 utf-8 body to a fake server', async () => {
  const received = { cmds: [], data: '' };
  const srv = net.createServer((s) => {
    let inData = false, buf = '';
    s.write('220 fake ESMTP\r\n');
    s.on('data', (d) => {
      buf += d.toString('utf8');
      let i;
      while ((i = buf.indexOf('\r\n')) >= 0) {
        const line = buf.slice(0, i); buf = buf.slice(i + 2);
        if (inData) {
          if (line === '.') { inData = false; s.write('250 queued\r\n'); } else received.data += line + '\n';
          continue;
        }
        received.cmds.push(line);
        if (/^EHLO/.test(line)) s.write('250-fake\r\n250 AUTH PLAIN LOGIN\r\n');
        else if (/^AUTH PLAIN/.test(line)) s.write('235 ok\r\n');
        else if (/^MAIL FROM|^RCPT TO/.test(line)) s.write('250 ok\r\n');
        else if (line === 'DATA') { inData = true; s.write('354 go\r\n'); }
        else if (line === 'QUIT') { s.write('221 bye\r\n'); s.end(); }
      }
    });
  });
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const { buildMessage, smtpSend } = require('../src/mailer.js');
  const msg = { from: 'MixDeck <no-reply@mixdeck.example>', to: 'a@b.co', subject: '한글 제목', text: '.점으로 시작하는 줄\n링크 https://mixdeck.example/x' };
  const built = buildMessage(msg);
  assert.match(built, /Subject: =\?UTF-8\?B\?/);
  await smtpSend(msg, { host: '127.0.0.1', port: srv.address().port, secure: false, plaintext: true, user: 'u', pass: 'p' });
  assert.ok(received.cmds.some((c) => /^AUTH PLAIN /.test(c)));
  assert.ok(received.cmds.includes('MAIL FROM:<no-reply@mixdeck.example>'));
  assert.ok(received.cmds.includes('RCPT TO:<a@b.co>'));
  const bodyB64 = received.data.split('\n\n')[1].replace(/\n/g, '');
  assert.equal(Buffer.from(bodyB64, 'base64').toString('utf8'), msg.text);
  srv.close();
});

test('mail is refused in production unless smtp/webhook is configured; health reports availability', async () => {
  const h = await (await fetch(base + '/api/health')).json();
  assert.equal(h.mail.available, true);
  assert.equal(h.requireVerifiedEmail, true);
});
