'use strict';
const fs = require('fs');
const path = require('path');
const config = require('./config');
const { HttpError, rateLimit } = require('./http-util');

const DAY = 86400000;
const clean = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b-\u001f]+/g, ' ').trim().slice(0, max);

// Who did what in the admin page. Kept apart from the members' own audit trail, which members can read.
function createAdminLog(db) {
  const ins = db.prepare('INSERT INTO admin_log (admin_id, admin_email, action, target, detail, created_at) VALUES (?,?,?,?,?,?)');
  const list = db.prepare('SELECT * FROM admin_log ORDER BY id DESC LIMIT ? OFFSET ?');
  return {
    add: (admin, action, target, detail) => ins.run(admin.id, admin.email, action, clean(target, 200), clean(detail, 500), Date.now()),
    list: (limit, offset) => list.all(limit, offset),
  };
}

function createNotices(db) {
  const live = db.prepare('SELECT id, title, body, level FROM notices WHERE active = 1 AND (ends_at IS NULL OR ends_at > ?) ORDER BY id DESC LIMIT 3');
  return { live: () => live.all(Date.now()) };
}

function registerAdmin({ add, db, auth, storage, jobs, mailer, usage, tracks, settings, log, needAdmin, deleteAccount }) {
  const q = {
    newInquiries: db.prepare("SELECT COUNT(*) AS n FROM inquiries WHERE status = 'new'"),
    inquiries: db.prepare("SELECT * FROM inquiries WHERE (@status = '' OR status = @status) AND (@q = '' OR email LIKE @like OR message LIKE @like OR name LIKE @like) ORDER BY created_at DESC LIMIT 200"),
    inquiry: db.prepare('SELECT * FROM inquiries WHERE id = ?'),
    setInquiry: db.prepare('UPDATE inquiries SET status = ?, admin_note = ? WHERE id = ?'),
    replied: db.prepare("UPDATE inquiries SET status = 'done', reply = ?, replied_at = ? WHERE id = ?"),
    delInquiry: db.prepare('DELETE FROM inquiries WHERE id = ?'),
    user: db.prepare('SELECT * FROM users WHERE id = ?'),
    setNote: db.prepare('UPDATE users SET admin_note = ? WHERE id = ?'),
    setReason: db.prepare('UPDATE users SET block_reason = ? WHERE id = ?'),
    setQuota: db.prepare('UPDATE users SET jobs_per_day = ? WHERE id = ?'),
    setRole: db.prepare('UPDATE users SET role = ? WHERE id = ?'),
    sessions: db.prepare('SELECT COUNT(*) AS n, MAX(created_at) AS last FROM sessions WHERE user_id = ? AND expires_at > ?'),
    userInquiries: db.prepare('SELECT id, category, message, status, created_at FROM inquiries WHERE user_id = ? OR email = ? ORDER BY id DESC LIMIT 20'),
    userAudit: db.prepare('SELECT action, detail, created_at FROM audit WHERE user_id = ? ORDER BY id DESC LIMIT 30'),
    notices: db.prepare('SELECT * FROM notices ORDER BY id DESC LIMIT 100'),
    addNotice: db.prepare('INSERT INTO notices (title, body, level, active, ends_at, created_at) VALUES (?,?,?,1,?,?)'),
    setNotice: db.prepare('UPDATE notices SET active = ? WHERE id = ?'),
    delNotice: db.prepare('DELETE FROM notices WHERE id = ?'),
  };
  const USER_WHERE = {
    all: '1', blocked: 'u.blocked_at IS NOT NULL', unverified: 'u.email_verified_at IS NULL', admin: "u.role = 'admin'", new7: 'u.created_at > ' + "(CAST(strftime('%s','now') AS INTEGER) - 604800) * 1000",
  };
  const userCols = `u.id, u.email, u.name, u.role, u.created_at, u.last_login_at, u.email_verified_at, u.blocked_at, u.admin_note,
    (SELECT COUNT(*) FROM tracks t WHERE t.user_id = u.id) AS n_tracks, (SELECT COUNT(*) FROM jobs j WHERE j.user_id = u.id) AS n_jobs`;
  const userList = Object.fromEntries(Object.entries(USER_WHERE).map(([k, w]) => [k, {
    rows: db.prepare(`SELECT ${userCols} FROM users u WHERE ${w} AND (@q = '' OR u.email LIKE @like OR u.name LIKE @like) ORDER BY u.created_at DESC LIMIT @limit OFFSET @offset`),
    count: db.prepare(`SELECT COUNT(*) AS n FROM users u WHERE ${w} AND (@q = '' OR u.email LIKE @like OR u.name LIKE @like)`),
  }]));
  const userDto = (u) => ({ id: u.id, email: u.email, name: u.name, role: u.role, createdAt: u.created_at, lastLoginAt: u.last_login_at, emailVerified: !!u.email_verified_at, blocked: !!u.blocked_at, hasNote: !!u.admin_note, tracks: u.n_tracks, jobs: u.n_jobs });
  const jobDto = (j) => ({ id: j.id, email: j.email, status: j.status, progress: j.progress, error: j.error, engine: j.engine, retention: j.retention, createdAt: j.created_at, startedAt: j.started_at, finishedAt: j.finished_at });

  const params = (ctx) => new URL(ctx.req.url, 'http://x').searchParams;
  const term = (p) => { const t = clean(p.get('q'), 60).replace(/[%_\\]/g, ' ').trim(); return { q: t, like: '%' + t + '%' }; };
  const page = (p, def, max) => ({ limit: Math.min(max, Math.max(1, Number(p.get('limit')) || def)), offset: Math.max(0, Math.floor(Number(p.get('offset'))) || 0) });
  const findUser = (ctx) => q.user.get(Number(ctx.params.id)) || (() => { throw new HttpError(404, 'not_found', '찾을 수 없어요.'); })();
  const findInquiry = (ctx) => q.inquiry.get(Number(ctx.params.id)) || (() => { throw new HttpError(404, 'not_found', '찾을 수 없어요.'); })();
  const needMail = () => { if (!mailer.available()) throw new HttpError(503, 'mail_unavailable', '메일 발송이 아직 설정되지 않았어요. 서버의 MAIL_TRANSPORT를 설정해주세요.'); };
  const bad = (msg) => new HttpError(400, 'bad_request', msg);
  // irreversible or privilege-changing actions ask for the admin's own password again
  async function reauth(ctx, me) {
    rateLimit('admin-pw:' + me.id, 10, 3600 * 1000);
    if (!(await auth.verifyUserPassword(me.id, ctx.body.password))) throw new HttpError(401, 'bad_credentials', '관리자 비밀번호가 올바르지 않아요.');
  }
  function protect(me, target) {
    if (target.id === me.id) throw new HttpError(400, 'protected', '본인 계정에는 할 수 없어요.');
    if (target.role === 'admin') throw new HttpError(400, 'protected', '관리자 계정에는 할 수 없어요. 먼저 관리자 권한을 해제해주세요.');
  }
  const get = (p, fn) => add('GET', p, async (ctx) => ({ body: await fn(ctx, needAdmin(ctx)) }));
  const act = (m, p, fn) => add(m, p, async (ctx) => ({ body: (await fn(ctx, needAdmin(ctx))) || { ok: true } }), { json: true });

  // ---- dashboard ----
  const off = config.tzOffsetHours * 3600 * 1000;
  const perDay = (sql) => db.prepare(`SELECT date((c + ${off}) / 1000, 'unixepoch') AS day, COUNT(*) AS n FROM (${sql}) WHERE c >= ? GROUP BY day`);
  const METRICS = {
    signups: perDay('SELECT created_at AS c FROM users'), plays: perDay('SELECT created_at AS c FROM track_plays WHERE weight > 0'),
    tracks: perDay('SELECT created_at AS c FROM tracks'), jobs: perDay('SELECT created_at AS c FROM jobs'),
  };
  const oldNew = db.prepare("SELECT MIN(created_at) AS t FROM inquiries WHERE status = 'new'");
  const failed = db.prepare("SELECT COUNT(*) AS n FROM jobs WHERE status = 'failed' AND created_at > ?");
  const hiddenN = db.prepare("SELECT COUNT(*) AS n FROM tracks WHERE status = 'hidden'");
  const activeN = db.prepare('SELECT COUNT(DISTINCT user_id) AS n FROM sessions WHERE created_at > ?');
  async function system() {
    const eng = await jobs.checkEngine();
    let disk = null, dbBytes = null, backup = null;
    try { const s = fs.statfsSync(config.dataDir); disk = { freeBytes: s.bavail * s.bsize, totalBytes: s.blocks * s.bsize }; } catch (e) { /* unsupported */ }
    try { dbBytes = db.prepare('PRAGMA page_count').get().page_count * db.prepare('PRAGMA page_size').get().page_size; } catch (e) { /* ignore */ }
    if (process.env.BACKUP_DIR) {
      try {
        const snap = fs.readdirSync(path.resolve(process.env.BACKUP_DIR)).filter((n) => /^\d{8}-\d{6}$/.test(n)).sort().pop();
        backup = snap ? fs.statSync(path.join(path.resolve(process.env.BACKUP_DIR), snap)).mtimeMs : 0;
      } catch (e) { backup = 0; }
    }
    return { mail: mailer.available(), separation: { ok: !!eng.ok, engine: eng.engine, note: eng.note }, assistant: config.anthropicConfigured, disk, dbBytes, backupAt: backup, backupConfigured: !!process.env.BACKUP_DIR, uptimeSec: Math.round(process.uptime()), node: process.versions.node };
  }
  get('/api/admin/stats', () => {
    const t = storage.totals();
    return { users: db.prepare('SELECT COUNT(*) AS n FROM users').get().n, files: t.n, storageBytes: t.bytes, jobs: jobs.adminCounts(), newInquiries: q.newInquiries.get().n, tracks: tracks.stats(), newReports: tracks.newReports() };
  });
  get('/api/admin/overview', async () => {
    const now = Date.now();
    const days = Array.from({ length: 30 }, (_, i) => usage.dayKey(now - (29 - i) * DAY));
    const series = {}, week = {};
    for (const [k, st] of Object.entries(METRICS)) {
      const by = Object.fromEntries(st.all(now - 31 * DAY).map((r) => [r.day, r.n]));
      series[k] = days.map((d) => by[d] || 0);
      const sum = (a, b) => series[k].slice(a, b).reduce((x, y) => x + y, 0);
      week[k] = { now: sum(23, 30), prev: sum(16, 23) };
    }
    return {
      todo: { newInquiries: q.newInquiries.get().n, oldestInquiryAt: oldNew.get().t, newReports: tracks.newReports(), hiddenTracks: hiddenN.get().n, failedJobs: failed.get(now - DAY).n, suspicious: tracks.suspicious().length },
      totals: { users: db.prepare('SELECT COUNT(*) AS n FROM users').get().n, active7: activeN.get(now - 7 * DAY).n, tracks: tracks.stats() },
      week, days, series, system: await system(),
    };
  });
  get('/api/admin/usage', (ctx) => {
    const m = params(ctx).get('month') || '';
    return { usage: usage.month(/^\d{4}-\d{2}$/.test(m) ? m : usage.monthKey()), series: usage.series(30) };
  });

  // ---- members ----
  get('/api/admin/users', (ctx, me) => {
    const p = params(ctx), f = userList[p.get('filter')] ? p.get('filter') : 'all', t = term(p), exporting = p.get('export') === '1';
    const pg = exporting ? { limit: 10000, offset: 0 } : page(p, 50, 200);
    const users = userList[f].rows.all({ ...t, ...pg }).map(userDto);
    if (exporting) log.add(me, 'members_exported', f + (t.q ? ' / ' + t.q : ''), users.length + '명');
    return { users, total: userList[f].count.get(t).n };
  });
  get('/api/admin/users/:id', (ctx, me) => {
    const u = findUser(ctx), now = Date.now(), s = q.sessions.get(u.id, now);
    log.add(me, 'member_viewed', u.email, '');
    return {
      user: { ...userDto({ ...u, n_tracks: 0, n_jobs: 0 }), note: u.admin_note || '', blockReason: u.block_reason || '', blockedAt: u.blocked_at, jobsPerDay: u.jobs_per_day, defaultJobsPerDay: settings.get('maxJobsPerDay'), sessions: s.n, listedAdmin: config.adminEmails.includes(u.email) },
      tracks: tracks.adminForUser(u.id),
      jobs: jobs.listForUser(u.id).slice(0, 20).map(jobDto),
      inquiries: q.userInquiries.all(u.id, u.email).map((i) => ({ id: i.id, category: i.category, message: i.message, status: i.status, createdAt: i.created_at })),
      activity: q.userAudit.all(u.id).map((a) => ({ action: a.action, detail: a.detail, at: a.created_at })),
    };
  });
  act('PATCH', '/api/admin/users/:id', async (ctx, me) => {
    const t = findUser(ctx), b = ctx.body;
    if (!['blocked', 'note', 'jobsPerDay', 'role'].some((k) => k in b)) throw new HttpError(400, 'bad_status', '바꿀 내용이 없어요.');
    // check everything first so a bad field never leaves the change half applied
    if ('blocked' in b && typeof b.blocked !== 'boolean') throw new HttpError(400, 'bad_status', '상태 값이 올바르지 않아요.');
    if ('jobsPerDay' in b && b.jobsPerDay !== null && !(Number.isInteger(b.jobsPerDay) && b.jobsPerDay >= 0 && b.jobsPerDay <= 1000)) throw bad('하루 횟수는 0~1000 사이로 적어주세요.');
    if ('role' in b && b.role !== 'admin' && b.role !== 'user') throw bad('권한 값이 올바르지 않아요.');
    if ('blocked' in b) protect(me, t);
    if ('role' in b) {
      if (t.id === me.id) throw new HttpError(400, 'protected', '본인 권한은 바꿀 수 없어요.');
      if (b.role === 'user' && config.adminEmails.includes(t.email)) throw new HttpError(400, 'protected', '서버 설정(ADMIN_EMAILS)에 있는 관리자예요. 설정에서 먼저 빼주세요.');
      if (b.role === 'admin' && t.blocked_at) throw new HttpError(400, 'protected', '정지된 계정은 관리자로 만들 수 없어요.');
      await reauth(ctx, me);
      q.setRole.run(b.role, t.id);
      log.add(me, b.role === 'admin' ? 'admin_granted' : 'admin_revoked', t.email, '');
    }
    if ('blocked' in b) {
      const reason = clean(b.reason, 300);
      auth.setBlocked(t.id, b.blocked); // blocking also signs the member out everywhere
      q.setReason.run(b.blocked ? reason : null, t.id);
      storage.audit(t.id, b.blocked ? 'account_blocked' : 'account_unblocked', '', '');
      log.add(me, b.blocked ? 'member_blocked' : 'member_unblocked', t.email, reason);
    }
    if ('note' in b) { q.setNote.run(clean(b.note, 1000) || null, t.id); log.add(me, 'member_note', t.email, ''); }
    if ('jobsPerDay' in b) { q.setQuota.run(b.jobsPerDay, t.id); log.add(me, 'member_quota', t.email, b.jobsPerDay === null ? '기본값' : b.jobsPerDay + '회/일'); }
  });
  act('POST', '/api/admin/users/:id/logout', (ctx, me) => { const t = findUser(ctx); auth.signOutEverywhere(t.id); log.add(me, 'member_signed_out', t.email, ''); });
  act('POST', '/api/admin/users/:id/mail', async (ctx, me) => {
    const t = findUser(ctx), kind = ctx.body.kind;
    if (kind !== 'verify' && kind !== 'reset') throw bad('메일 종류가 올바르지 않아요.');
    if (kind === 'verify' && t.email_verified_at) throw bad('이미 인증된 회원이에요.');
    needMail();
    const ok = await (kind === 'verify' ? auth.sendVerification(t) : auth.requestReset(t.email).then(() => true)).catch((e) => { console.error('admin mail failed:', e.message); return false; });
    if (!ok) throw new HttpError(502, 'mail_failed', '메일을 보내지 못했어요. 메일 설정을 확인해주세요.');
    log.add(me, kind === 'verify' ? 'verification_sent' : 'reset_sent', t.email, '');
  });
  act('DELETE', '/api/admin/users/:id', async (ctx, me) => {
    const t = findUser(ctx); protect(me, t);
    if (String(ctx.body.confirmEmail || '').trim().toLowerCase() !== t.email) throw bad('확인용 이메일이 회원 이메일과 달라요.');
    await reauth(ctx, me);
    const r = deleteAccount(t.id, '');
    log.add(me, 'member_deleted', t.email, '파일 ' + r.files + '개, 곡 ' + r.tracks + '개 삭제' + (ctx.body.reason ? ' / ' + clean(ctx.body.reason, 300) : ''));
    return { ok: true, filesDeleted: r.files, tracksDeleted: r.tracks };
  });

  // ---- inquiries ----
  get('/api/admin/inquiries', (ctx) => {
    const p = params(ctx), status = ['new', 'read', 'done'].includes(p.get('status')) ? p.get('status') : '';
    return { inquiries: q.inquiries.all({ status, ...term(p) }).map((i) => ({ id: i.id, userId: i.user_id, email: i.email, name: i.name, category: i.category, message: i.message, status: i.status, createdAt: i.created_at, note: i.admin_note || '', reply: i.reply || '', repliedAt: i.replied_at })) };
  });
  act('PATCH', '/api/admin/inquiries/:id', (ctx, me) => {
    const i = findInquiry(ctx), status = ctx.body.status === undefined ? i.status : String(ctx.body.status);
    if (!['new', 'read', 'done'].includes(status)) throw new HttpError(400, 'bad_status', '상태 값이 올바르지 않아요.');
    q.setInquiry.run(status, ctx.body.note === undefined ? i.admin_note : clean(ctx.body.note, 1000) || null, i.id);
    if (status !== i.status) log.add(me, 'inquiry_status', '#' + i.id, status);
  });
  act('POST', '/api/admin/inquiries/:id/reply', async (ctx, me) => {
    const i = findInquiry(ctx), text = String(ctx.body.text || '').replace(/\r\n/g, '\n').trim();
    if (text.length < 2 || text.length > 5000) throw bad('답장 내용을 2자 이상 5,000자 이하로 적어주세요.');
    // a member also reads the answer under 내 계정 > 내 문의, so only an answer to a visitor strictly needs mail
    const mailed = mailer.available();
    if (!mailed && !i.user_id) needMail();
    if (mailed) try { await mailer.send({ to: i.email, subject: '[MixDeck AI] 문의하신 내용에 답변드려요', text: (i.name || '고객') + '님, 안녕하세요.\n\n' + text + '\n\n----- 보내주신 문의 -----\n' + i.message + '\n\n— MixDeck AI' }); }
    catch (e) { console.error('reply mail failed:', e.message); throw new HttpError(502, 'mail_failed', '답장을 보내지 못했어요. 메일 설정을 확인해주세요.'); }
    q.replied.run(text, Date.now(), i.id);
    log.add(me, 'inquiry_replied', '#' + i.id, i.email + (mailed ? '' : ' / 메일 없이 회원 페이지에만'));
    return { ok: true, mailed };
  });
  act('DELETE', '/api/admin/inquiries/:id', (ctx, me) => { const i = findInquiry(ctx); q.delInquiry.run(i.id); log.add(me, 'inquiry_deleted', '#' + i.id, i.email); });

  // ---- separation jobs ----
  get('/api/admin/jobs', () => ({ jobs: jobs.adminList().map(jobDto) }));
  act('DELETE', '/api/admin/jobs/:id', (ctx, me) => {
    const j = jobs.get(ctx.params.id);
    if (!j) throw new HttpError(404, 'not_found', '찾을 수 없어요.');
    if (j.status === 'running') throw new HttpError(409, 'job_running', '처리 중인 작업은 끝난 뒤에 지울 수 있어요.');
    storage.listForJob(j.id).forEach((f) => storage.removeRow(f, 'deleted_by_admin', ''));
    jobs.remove(j.id);
    log.add(me, 'job_deleted', j.id, j.status);
  });

  // ---- notices, settings, log ----
  get('/api/admin/notices', () => ({ notices: q.notices.all().map((n) => ({ id: n.id, title: n.title, body: n.body, level: n.level, active: !!n.active, endsAt: n.ends_at, createdAt: n.created_at })) }));
  act('POST', '/api/admin/notices', (ctx, me) => {
    const b = ctx.body, title = clean(b.title, 80), body = clean(b.body, 500), ends = b.endsAt == null || b.endsAt === '' ? null : Number(b.endsAt);
    if (!title) throw bad('공지 제목을 적어주세요.');
    if (ends !== null && !(ends > Date.now())) throw bad('끝나는 시각은 지금보다 뒤여야 해요.');
    q.addNotice.run(title, body, b.level === 'warn' ? 'warn' : 'info', ends, Date.now());
    log.add(me, 'notice_created', title, '');
  });
  act('PATCH', '/api/admin/notices/:id', (ctx, me) => {
    if (typeof ctx.body.active !== 'boolean') throw bad('상태 값이 올바르지 않아요.');
    if (!q.setNotice.run(ctx.body.active ? 1 : 0, Number(ctx.params.id)).changes) throw new HttpError(404, 'not_found', '찾을 수 없어요.');
    log.add(me, ctx.body.active ? 'notice_shown' : 'notice_hidden', '#' + ctx.params.id, '');
  });
  act('DELETE', '/api/admin/notices/:id', (ctx, me) => { if (!q.delNotice.run(Number(ctx.params.id)).changes) throw new HttpError(404, 'not_found', '찾을 수 없어요.'); log.add(me, 'notice_deleted', '#' + ctx.params.id, ''); });
  get('/api/admin/settings', () => ({ settings: settings.all() }));
  act('PATCH', '/api/admin/settings', (ctx, me) => {
    const entries = Object.entries(ctx.body || {});
    if (!entries.length) throw bad('바꿀 설정이 없어요.');
    for (const [k, v] of entries) if (!settings.has(k) || !settings.valid(k, v)) throw bad('설정 값을 확인해주세요. (숫자는 1~1000)');
    for (const [k, v] of entries) { if (settings.get(k) === v) continue; log.add(me, 'setting_changed', k, String(settings.get(k)) + ' → ' + String(v)); settings.set(k, v); }
    return { settings: settings.all() };
  });
  get('/api/admin/log', (ctx) => { const pg = page(params(ctx), 100, 200); return { entries: log.list(pg.limit, pg.offset).map((l) => ({ id: l.id, admin: l.admin_email, action: l.action, target: l.target, detail: l.detail, at: l.created_at })) }; });
}

module.exports = { registerAdmin, createAdminLog, createNotices };
