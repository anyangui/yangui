#!/usr/bin/env node
'use strict';
// Give (or take away) the admin role on the server itself:   npm run make-admin -- you@example.com [--remove]
// Sign up on the site first. Needed when mail is not configured, because ADMIN_EMAILS only applies to verified addresses.
const { openDb } = require('../src/db');
const email = String(process.argv[2] || '').trim().toLowerCase();
const remove = process.argv.includes('--remove');
if (!email || email.startsWith('--')) { console.error('사용법: npm run make-admin -- 이메일 [--remove]'); process.exit(2); }
const db = openDb();
const u = db.prepare('SELECT id, role FROM users WHERE email = ?').get(email);
if (!u) { console.error('가입된 계정이 없어요: ' + email + ' (사이트에서 먼저 가입해주세요)'); db.close(); process.exit(1); }
db.prepare('UPDATE users SET role = ? WHERE id = ?').run(remove ? 'user' : 'admin', u.id);
db.prepare('INSERT INTO audit (user_id, action, detail, created_at, ip) VALUES (?,?,?,?,?)').run(u.id, remove ? 'admin_removed' : 'admin_granted', 'make-admin script', Date.now(), '');
console.log(email + (remove ? ' → 일반 회원으로 바꿨어요.' : ' → 관리자로 바꿨어요. 페이지를 새로고침하면 관리자 메뉴가 보여요.'));
db.close();
