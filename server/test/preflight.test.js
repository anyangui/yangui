'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const script = path.join(__dirname, '..', 'scripts', 'preflight.js');
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'mixdeck-pre-'));
test.after(() => fs.rmSync(root, { recursive: true, force: true }));

const PAGES = ['index.html', 'studio.html', 'login.html', 'signup.html', 'account.html', 'forgot.html', 'reset.html', 'verify.html', 'contact.html', 'privacy.html', 'terms.html', 'chart.html', 'publish.html', 'embed.html', 'admin.html', 'styles.css', 'md-client.js', 'md-preview.js', 'md-dsp.js', 'admin.js'];
function site(legal) {
  const dir = fs.mkdtempSync(path.join(root, 'site-'));
  PAGES.forEach((p) => fs.writeFileSync(path.join(dir, p), '<html></html>'));
  fs.writeFileSync(path.join(dir, 'privacy.html'), legal);
  fs.writeFileSync(path.join(dir, 'terms.html'), legal);
  return dir;
}
const run = (env) => spawnSync('node', [script], { env: { PATH: process.env.PATH, ...env }, encoding: 'utf8' });

test('preflight fails on a dev-like setup and on unfilled legal placeholders', () => {
  const r = run({ SITE_DIR: site('<p>시행일: [시행일 기입] 관할 법원: [기입] 운영자 [서비스 운영자명]</p>'), DATA_DIR: path.join(root, 'd1') });
  assert.equal(r.status, 1);
  assert.match(r.stdout, /\[FAIL\] NODE_ENV=production/);
  assert.match(r.stdout, /\[FAIL\] PUBLIC_URL/);
  assert.match(r.stdout, /\[FAIL\] privacy\.html 빈칸/);
  assert.match(r.stdout, /\[기입\]/, 'a bare [기입] placeholder is caught too');
  assert.match(r.stdout, /공개하지 마세요/);
});

test('preflight passes (with warnings only) on a correctly configured production setup', () => {
  const backups = path.join(root, 'bk');
  fs.mkdirSync(backups);
  const r = run({
    NODE_ENV: 'production', PUBLIC_URL: 'https://mixdeck.example', ADMIN_EMAILS: 'me@example.com', TRUST_PROXY: '1',
    MAIL_TRANSPORT: 'webhook', MAIL_WEBHOOK_URL: 'https://mail.example/hook', REQUIRE_VERIFIED_EMAIL: '1',
    FIXED_MONTHLY_KRW: '30000', MONTHLY_BUDGET_KRW: '100000', BACKUP_DIR: backups,
    SITE_DIR: site('<p>모두 채워진 문서입니다.</p>'), DATA_DIR: path.join(root, 'd2'),
  });
  assert.equal(r.status, 0, r.stdout);
  assert.doesNotMatch(r.stdout, /\[FAIL\]/);
  assert.match(r.stdout, /\[PASS\] PUBLIC_URL/);
  assert.match(r.stdout, /\[WARN\] 백업 스냅샷/, 'no snapshot yet is a warning');
});

test('preflight refuses an http PUBLIC_URL and a BACKUP_DIR inside DATA_DIR', () => {
  const data = path.join(root, 'd3');
  const r = run({ NODE_ENV: 'production', PUBLIC_URL: 'http://mixdeck.example', ADMIN_EMAILS: 'a@b.co', BACKUP_DIR: path.join(data, 'bk'), DATA_DIR: data, SITE_DIR: site('ok') });
  assert.equal(r.status, 1);
  assert.match(r.stdout, /\[FAIL\] PUBLIC_URL/);
  assert.match(r.stdout, /\[FAIL\] BACKUP_DIR/);
});
