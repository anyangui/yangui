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
  return u ? { id: u.id, email: u.email, name: u.name, role: u.role, createdAt: u.created_at, emailVerified: !!u.email_verified_at } : null;
}

function createAuth(db, mailer) {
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
    setVerified: db.prepare('UPDATE users SET email_verified_at = ? WHERE id = ? AND email_verified_at IS NULL'),
    setRole: db.prepare('UPDATE users SET role = ? WHERE id = ?'),
    setBlocked: db.prepare('UPDATE users SET blocked_at = ? WHERE id = ?'),
    insertToken: db.prepare('INSERT INTO email_tokens (token_hash, user_id, kind, created_at, expires_at) VALUES (?,?,?,?,?)'),
    tokenByHash: db.prepare('SELECT * FROM email_tokens WHERE token_hash = ?'),
    deleteToken: db.prepare('DELETE FROM email_tokens WHERE token_hash = ?'),
    deleteUserTokens: db.prepare('DELETE FROM email_tokens WHERE user_id = ? AND kind = ?'),
    purgeTokens: db.prepare('DELETE FROM email_tokens WHERE expires_at < ?'),
  };
  const TOKEN_TTL = { verify: 3 * 86400 * 1000, reset: 60 * 60 * 1000 };

  // ADMIN_EMAILS grants the role only to someone who proved they own that inbox. Otherwise whoever signs up with the
  // address first would become admin. Without mail, use `npm run make-admin -- <email>` on the server.
  function grantAdminIfListed(userId) {
    const u = q.userById.get(userId);
    if (u && u.email_verified_at && u.role !== 'admin' && config.adminEmails.includes(u.email)) q.setRole.run('admin', userId);
  }
  function linkBase() {
    if (config.publicUrl) return config.publicUrl;
    if (config.production) return '';
    return 'http://localhost:' + config.port;
  }
  // one live token per user and kind; only its hash is stored
  function issueToken(userId, kind) {
    q.deleteUserTokens.run(userId, kind);
    const token = crypto.randomBytes(32).toString('base64url');
    const now = Date.now();
    q.insertToken.run(sha256(token), userId, kind, now, now + TOKEN_TTL[kind]);
    return token;
  }
  function takeToken(token, kind) {
    const row = q.tokenByHash.get(sha256(String(token || '')));
    if (!row || row.kind !== kind || row.expires_at < Date.now()) throw new HttpError(400, 'bad_token', '링크가 만료됐거나 올바르지 않아요. 새 링크를 요청해주세요.');
    q.deleteToken.run(row.token_hash); // single use
    return row;
  }
  async function sendVerification(user) {
    const base = linkBase();
    if (!base || !mailer.available()) return false;
    const token = issueToken(user.id, 'verify');
    await mailer.send({ to: user.email, subject: '[MixDeck AI] 이메일 주소를 인증해주세요', text:
      (user.name || '회원') + '님, 안녕하세요.\n\n아래 링크를 열면 이메일 인증이 완료돼요. (3일 안에 열어주세요)\n' + base + '/verify.html?token=' + token +
      '\n\n본인이 가입하지 않았다면 이 메일을 무시해주세요.\n— MixDeck AI' });
    return true;
  }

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
      const role = !config.production && config.adminEmails.includes(email) ? 'admin' : 'user'; // local development convenience only
      const info = q.insertUser.run(email, name, hash, salt, role, Date.now());
      const user = q.userById.get(Number(info.lastInsertRowid));
      await startSession(res, user, req, ip);
      sendVerification(user).catch((e) => console.error('verification mail failed:', e.message));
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
      if (user.blocked_at) throw new HttpError(403, 'account_blocked', '이용이 정지된 계정이에요. 문의하기로 연락해주세요.');
      grantAdminIfListed(user.id);
      await startSession(res, user, req, ip);
      return publicUser(q.userById.get(user.id));
    },
    signOutEverywhere(userId) { q.deleteUserSessions.run(userId); },
    setBlocked(userId, blocked) { q.setBlocked.run(blocked ? Date.now() : null, userId); if (blocked) q.deleteUserSessions.run(userId); },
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
      const u = q.userById.get(s.user_id);
      return u && !u.blocked_at ? u : null;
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
    purgeSessions() { q.purgeSessions.run(Date.now()); q.purgeTokens.run(Date.now()); },
    sendVerification,
    verifyEmail(token) {
      const row = takeToken(token, 'verify');
      q.setVerified.run(Date.now(), row.user_id);
      grantAdminIfListed(row.user_id);
      return publicUser(q.userById.get(row.user_id));
    },
    // Always resolves without revealing whether the address has an account.
    async requestReset(email) {
      const base = linkBase();
      if (!base || !mailer.available()) throw new HttpError(503, 'mail_unavailable', '메일 발송이 아직 설정되지 않았어요. 문의하기로 알려주시면 직접 도와드릴게요.');
      const user = q.userByEmail.get(String(email || '').trim().toLowerCase());
      if (!user) return;
      const token = issueToken(user.id, 'reset');
      await mailer.send({ to: user.email, subject: '[MixDeck AI] 비밀번호 재설정', text:
        (user.name || '회원') + '님, 비밀번호 재설정을 요청하셨어요.\n\n아래 링크에서 새 비밀번호를 정해주세요. (1시간 안에, 한 번만 쓸 수 있어요)\n' + base + '/reset.html?token=' + token +
        '\n\n요청하지 않았다면 이 메일을 무시하세요. 비밀번호는 바뀌지 않아요.\n— MixDeck AI' });
    },
    async resetPassword(token, next) {
      if (typeof next !== 'string' || next.length < 8 || next.length > 200) throw new HttpError(400, 'weak_password', '새 비밀번호는 8자 이상이어야 해요.');
      const row = takeToken(token, 'reset');
      const { hash, salt } = await hashPassword(next);
      q.updatePassword.run(hash, salt, row.user_id);
      q.setVerified.run(Date.now(), row.user_id); // proving control of the inbox also verifies it
      grantAdminIfListed(row.user_id);
      q.deleteUserSessions.run(row.user_id);      // sign out every device
      q.deleteUserTokens.run(row.user_id, 'reset');
      return row.user_id;
    },
    publicUser,
  };
}

module.exports = { createAuth, publicUser };
