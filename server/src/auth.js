'use strict';
const crypto = require('crypto');
const { promisify } = require('util');
const config = require('./config');
const { HttpError, newId, sha256, parseCookies, cookieHeader } = require('./http-util');

const scrypt = promisify(crypto.scrypt);
const COOKIE = 'mxd_sid';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function hashPassword(password, saltHex) {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const hash = (await scrypt(password, Buffer.from(salt, 'hex'), 64)).toString('hex');
  return { hash, salt };
}
async function verifyPassword(password, hashHex, saltHex) {
  const { hash } = await hashPassword(password, saltHex);
  const a = Buffer.from(hash, 'hex'), b = Buffer.from(hashHex, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function publicUser(u) {
  return u ? { id: u.id, email: u.email, name: u.name, role: u.role, createdAt: u.created_at } : null;
}

function createAuth(db) {
  const q = {
    userByEmail: db.prepare('SELECT * FROM users WHERE email = ?'),
    userById: db.prepare('SELECT * FROM users WHERE id = ?'),
    insertUser: db.prepare('INSERT INTO users (email, name, pass_hash, pass_salt, role, created_at) VALUES (?,?,?,?,?,?)'),
    touchLogin: db.prepare('UPDATE users SET last_login_at = ? WHERE id = ?'),
    insertSession: db.prepare('INSERT INTO sessions (id, user_id, created_at, expires_at, ip, ua) VALUES (?,?,?,?,?,?)'),
    sessionById: db.prepare('SELECT * FROM sessions WHERE id = ?'),
    deleteSession: db.prepare('DELETE FROM sessions WHERE id = ?'),
    deleteUserSessions: db.prepare('DELETE FROM sessions WHERE user_id = ?'),
    updateName: db.prepare('UPDATE users SET name = ? WHERE id = ?'),
    updatePassword: db.prepare('UPDATE users SET pass_hash = ?, pass_salt = ? WHERE id = ?'),
    purgeSessions: db.prepare('DELETE FROM sessions WHERE expires_at < ?'),
  };

  function validate({ email, password, name }) {
    const e = String(email || '').trim().toLowerCase();
    if (!EMAIL_RE.test(e) || e.length > 254) throw new HttpError(400, 'bad_email', '이메일 형식을 확인해주세요.');
    if (typeof password !== 'string' || password.length < 8) throw new HttpError(400, 'weak_password', '비밀번호는 8자 이상이어야 해요.');
    if (password.length > 200) throw new HttpError(400, 'bad_password', '비밀번호가 너무 길어요.');
    return { email: e, name: String(name || '').trim().slice(0, 60) };
  }

  async function startSession(res, user, req, ip) {
    const token = crypto.randomBytes(32).toString('base64url');
    const now = Date.now();
    const exp = now + config.sessionDays * 86400 * 1000;
    q.insertSession.run(sha256(token), user.id, now, exp, ip, String(req.headers['user-agent'] || '').slice(0, 200));
    q.touchLogin.run(now, user.id);
    const prev = res.getHeader('Set-Cookie');
    const cookie = cookieHeader(COOKIE, token, { maxAgeSec: config.sessionDays * 86400, secure: config.secureCookies });
    res.setHeader('Set-Cookie', prev ? [].concat(prev, cookie) : cookie);
  }

  return {
    COOKIE,
    async signup(req, res, body, ip) {
      const { email, name } = validate(body);
      if (body.agree !== true) throw new HttpError(400, 'must_agree', '이용약관과 개인정보 처리방침에 동의해주세요.');
      if (q.userByEmail.get(email)) throw new HttpError(409, 'email_taken', '이미 가입된 이메일이에요.');
      const { hash, salt } = await hashPassword(body.password);
      const role = config.adminEmails.includes(email) ? 'admin' : 'user';
      const info = q.insertUser.run(email, name, hash, salt, role, Date.now());
      const user = q.userById.get(Number(info.lastInsertRowid));
      await startSession(res, user, req, ip);
      return publicUser(user);
    },
    async login(req, res, body, ip) {
      const email = String(body.email || '').trim().toLowerCase();
      const user = q.userByEmail.get(email);
      // run the hash either way so response time doesn't reveal whether the email exists
      const ok = user
        ? await verifyPassword(String(body.password || ''), user.pass_hash, user.pass_salt)
        : (await hashPassword(String(body.password || ''), '00'.repeat(16)), false);
      if (!ok) throw new HttpError(401, 'bad_credentials', '이메일 또는 비밀번호가 올바르지 않아요.');
      await startSession(res, user, req, ip);
      return publicUser(user);
    },
    logout(req, res) {
      const token = parseCookies(req.headers.cookie)[COOKIE];
      if (token) q.deleteSession.run(sha256(token));
      res.setHeader('Set-Cookie', cookieHeader(COOKIE, '', { clear: true, secure: config.secureCookies }));
    },
    getUser(req) {
      const token = parseCookies(req.headers.cookie)[COOKIE];
      if (!token) return null;
      const s = q.sessionById.get(sha256(token));
      if (!s || s.expires_at < Date.now()) return null;
      return q.userById.get(s.user_id) || null;
    },
    updateName(userId, name) { q.updateName.run(String(name || '').trim().slice(0, 60), userId); return publicUser(q.userById.get(userId)); },
    async changePassword(userId, current, next) {
      const u = q.userById.get(userId);
      if (!(await verifyPassword(String(current || ''), u.pass_hash, u.pass_salt))) throw new HttpError(401, 'bad_credentials', '현재 비밀번호가 올바르지 않아요.');
      if (typeof next !== 'string' || next.length < 8 || next.length > 200) throw new HttpError(400, 'weak_password', '새 비밀번호는 8자 이상이어야 해요.');
      const { hash, salt } = await hashPassword(next);
      q.updatePassword.run(hash, salt, userId);
      q.deleteUserSessions.run(userId);
    },
    async verifyUserPassword(userId, password) {
      const u = q.userById.get(userId);
      return verifyPassword(String(password || ''), u.pass_hash, u.pass_salt);
    },
    purgeSessions() { q.purgeSessions.run(Date.now()); },
    publicUser,
  };
}

module.exports = { createAuth, publicUser };
