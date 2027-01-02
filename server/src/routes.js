'use strict';
const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');
const config = require('./config');
const { createTracks } = require('./tracks');
const { createAssistant } = require('./assistant');
const { HttpError, sendJson, readJson, rateLimit, newId } = require('./http-util');

const AUDIO_EXT = new Set(['wav', 'mp3', 'flac', 'm4a', 'aac', 'ogg', 'oga', 'aif', 'aiff']);
const INQUIRY_CATEGORIES = new Set(['general', 'bug', 'account', 'privacy', 'business', 'copyright']);

function createRoutes({ db, auth, storage, jobs, mailer, usage }) {
  const qInq = {
    insert: db.prepare('INSERT INTO inquiries (user_id, email, name, category, message, created_at, ip) VALUES (?,?,?,?,?,?,?)'),
    list: db.prepare('SELECT * FROM inquiries ORDER BY created_at DESC LIMIT 200'),
    setStatus: db.prepare('UPDATE inquiries SET status = ? WHERE id = ?'),
    countNew: db.prepare("SELECT COUNT(*) AS n FROM inquiries WHERE status = 'new'"),
  };
  const qUsers = {
    count: db.prepare('SELECT COUNT(*) AS n FROM users'),
    list: db.prepare('SELECT id, email, name, role, created_at, last_login_at, email_verified_at, blocked_at FROM users ORDER BY created_at DESC LIMIT 200'),
    del: db.prepare('DELETE FROM users WHERE id = ?'),
    byId: db.prepare('SELECT id, email, role FROM users WHERE id = ?'),
  };
  const qAudit = db.prepare('SELECT action, detail, created_at FROM audit WHERE user_id = ? ORDER BY id DESC LIMIT 100');
  const qUserJobsDelete = db.prepare('DELETE FROM jobs WHERE user_id = ?');

  const fileDto = (f) => ({ id: f.id, kind: f.kind, name: f.name, size: f.size, jobId: f.job_id, createdAt: f.created_at, expiresAt: f.expires_at, downloadedAt: f.downloaded_at });
  const jobDto = (j, files) => ({
    id: j.id, status: j.status, progress: j.progress, error: j.error, retention: j.retention, engine: j.engine,
    inputName: j.input_name, createdAt: j.created_at, startedAt: j.started_at, finishedAt: j.finished_at,
    stems: (files || []).filter((f) => f.kind === 'stem').map(fileDto),
  });

  function probeDuration(file) {
    return new Promise((resolve) => {
      execFile('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], { timeout: 30000 }, (err, stdout) => {
        if (err && err.code === 'ENOENT') return resolve(null); // ffprobe not installed: skip the check
        const d = parseFloat(String(stdout).trim());
        resolve(Number.isFinite(d) ? d : NaN);
      });
    });
  }

  function receiveUpload(req, dest, maxBytes) {
    return new Promise((resolve, reject) => {
      let size = 0;
      let failed = false;
      const out = fs.createWriteStream(dest, { flags: 'wx' });
      const fail = (err) => { if (failed) return; failed = true; out.destroy(); try { fs.unlinkSync(dest); } catch (e) { /* none */ } reject(err); };
      req.on('data', (c) => {
        size += c.length;
        if (size > maxBytes) { fail(new HttpError(413, 'too_large', '파일이 너무 커요. (최대 ' + Math.round(maxBytes / 1048576) + 'MB)')); req.unpipe(out); }
      });
      req.on('aborted', () => fail(new HttpError(400, 'aborted', '업로드가 중단됐어요.')));
      req.on('error', fail);
      out.on('error', fail);
      out.on('finish', () => { if (!failed) { usage.add('upload_bytes', size); resolve(size); } });
      req.pipe(out);
    });
  }

  function sanitizeName(name) {
    return String(name || 'file').replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_').slice(0, 120) || 'file';
  }

  function streamFile(res, row, { deleteAfter } = {}) {
    let stat;
    try { stat = fs.statSync(row.path); } catch (e) { throw new HttpError(410, 'gone', '파일이 이미 삭제됐어요.'); }
    const ext = path.extname(row.name).toLowerCase();
    const type = ext === '.flac' ? 'audio/flac' : ext === '.wav' ? 'audio/wav' : ext === '.mp3' ? 'audio/mpeg' : 'application/octet-stream';
    res.writeHead(200, {
      'Content-Type': type,
      'Content-Length': stat.size,
      'Content-Disposition': "attachment; filename*=UTF-8''" + encodeURIComponent(sanitizeName(row.name)),
      'Cache-Control': 'no-store',
    });
    const rs = fs.createReadStream(row.path);
    rs.pipe(res);
    res.on('close', () => {
      if (res.writableFinished) {
        usage.add('download_bytes', stat.size);
        storage.markDownloaded(row.id);
        if (deleteAfter) { const cur = storage.get(row.id); if (cur) storage.removeRow(cur, 'deleted_after_download'); }
      }
    });
  }

  const needUser = (ctx) => { if (!ctx.user) throw new HttpError(401, 'login_required', '로그인이 필요해요.'); return ctx.user; };
  const needAdmin = (ctx) => { const u = needUser(ctx); if (u.role !== 'admin') throw new HttpError(403, 'forbidden', '권한이 없어요.'); return u; };
  const own = (ctx, row) => { if (!row || row.user_id !== needUser(ctx).id) throw new HttpError(404, 'not_found', '찾을 수 없어요.'); return row; };

  const routes = [];
  const add = (method, pattern, handler, opts) => routes.push({ method, re: new RegExp('^' + pattern.replace(/:(\w+)/g, '(?<$1>[^/]+)') + '$'), handler, opts: opts || {} });

  add('GET', '/api/health', async () => {
    const eng = await jobs.checkEngine();
    return { status: 200, body: {
      ok: true, version: '0.2.0', auth: true,
      mail: { available: mailer.available() }, assistant: assistant.status(), requireVerifiedEmail: config.requireVerifiedEmail,
      separation: { available: !!eng.ok, engine: eng.engine, note: eng.note },
      limits: { maxUploadMB: Math.round(config.maxUploadBytes / 1048576), maxDurationSec: config.maxDurationSec, maxJobsPerDay: config.maxJobsPerDay, retentionHours: Math.round(config.maxRetentionMs / 3600000), maxTrackMB: Math.round(config.maxTrackBytes / 1048576) },
    } };
  });

  const assistant = createAssistant({ db, usage });
  const tracks = createTracks({ db, storage, mailer, usage, add, helpers: { receiveUpload, probeDuration, needUser, needAdmin, sanitizeName } });

  // ---- accounts ----
  add('POST', '/api/auth/signup', async (ctx) => { rateLimit('signup:' + ctx.ip, config.signupsPerHourPerIp, 3600 * 1000); return { status: 201, body: { user: await auth.signup(ctx.req, ctx.res, ctx.body, ctx.ip) } }; }, { json: true });
  add('POST', '/api/auth/login', async (ctx) => { rateLimit('login:' + ctx.ip, 10, 60 * 1000); return { body: { user: await auth.login(ctx.req, ctx.res, ctx.body, ctx.ip) } }; }, { json: true });
  add('POST', '/api/auth/logout', async (ctx) => { auth.logout(ctx.req, ctx.res); return { body: { ok: true } }; });
  add('POST', '/api/auth/verify', async (ctx) => { rateLimit('verify:' + ctx.ip, 20, 3600 * 1000); return { body: { ok: true, user: auth.verifyEmail(ctx.body.token) } }; }, { json: true });
  add('POST', '/api/auth/resend-verification', async (ctx) => {
    const u = needUser(ctx);
    if (u.email_verified_at) return { body: { ok: true, alreadyVerified: true } };
    rateLimit('resend:' + u.id, 3, 3600 * 1000);
    const sent = await auth.sendVerification(u).catch((e) => { console.error('verification mail failed:', e.message); return false; });
    if (!sent) throw new HttpError(503, 'mail_unavailable', '메일 발송이 아직 설정되지 않았어요. 문의하기로 알려주세요.');
    return { body: { ok: true } };
  });
  add('POST', '/api/auth/forgot', async (ctx) => {
    rateLimit('forgot:ip:' + ctx.ip, 5, 3600 * 1000);
    rateLimit('forgot:mail:' + String(ctx.body.email || '').trim().toLowerCase().slice(0, 254), 3, 3600 * 1000);
    await auth.requestReset(ctx.body.email).catch((e) => { if (e instanceof HttpError) throw e; console.error('reset mail failed:', e.message); });
    return { body: { ok: true } };
  }, { json: true });
  add('POST', '/api/auth/reset', async (ctx) => {
    rateLimit('reset:' + ctx.ip, 10, 3600 * 1000);
    const userId = await auth.resetPassword(ctx.body.token, ctx.body.password);
    storage.audit(userId, 'password_reset', 'via email link', ctx.ip);
    return { body: { ok: true } };
  }, { json: true });
  add('GET', '/api/me', async (ctx) => ({ body: { user: auth.publicUser(ctx.user) } }));
  add('PATCH', '/api/me', async (ctx) => { const u = needUser(ctx); return { body: { user: auth.updateName(u.id, ctx.body.name) } }; }, { json: true });
  add('POST', '/api/me/password', async (ctx) => { const u = needUser(ctx); rateLimit('pw:' + u.id, 5, 3600 * 1000); await auth.changePassword(u.id, ctx.body.current, ctx.body.next); auth.logout(ctx.req, ctx.res); return { body: { ok: true, relogin: true } }; }, { json: true });
  add('DELETE', '/api/me', async (ctx) => {
    const u = needUser(ctx);
    rateLimit('delme:' + u.id, 5, 3600 * 1000);
    if (!(await auth.verifyUserPassword(u.id, ctx.body.password))) throw new HttpError(401, 'bad_credentials', '비밀번호가 올바르지 않아요.');
    const n = storage.removeUserFiles(u.id, 'account_deleted_file', ctx.ip);
    const nt = tracks.removeUserTracks(u.id, 'account_deleted_track', ctx.ip);
    storage.audit(u.id, 'account_deleted', 'files removed: ' + n + ', tracks removed: ' + nt, ctx.ip);
    qUserJobsDelete.run(u.id);
    qUsers.del.run(u.id);
    auth.logout(ctx.req, ctx.res);
    return { body: { ok: true, filesDeleted: n, tracksDeleted: nt } };
  }, { json: true });
  add('GET', '/api/audit', async (ctx) => ({ body: { entries: qAudit.all(needUser(ctx).id).map((a) => ({ action: a.action, detail: a.detail, at: a.created_at })) } }));

  // ---- files ----
  add('GET', '/api/files', async (ctx) => ({ body: { files: storage.listForUser(needUser(ctx).id).map(fileDto) } }));
  add('GET', '/api/files/:id/download', async (ctx) => {
    const row = own(ctx, storage.get(ctx.params.id));
    streamFile(ctx.res, row, { deleteAfter: !!row.delete_on_download });
    return { handled: true };
  });
  add('DELETE', '/api/files/:id', async (ctx) => { const row = own(ctx, storage.get(ctx.params.id)); storage.removeRow(row, 'user_deleted', ctx.ip); return { body: { ok: true } }; });
  add('DELETE', '/api/files', async (ctx) => {
    const u = needUser(ctx);
    const n = storage.removeUserFiles(u.id, 'user_deleted', ctx.ip);
    qUserJobsDelete.run(u.id);
    return { body: { ok: true, filesDeleted: n } };
  });

  // ---- stem separation jobs ----
  add('POST', '/api/jobs', async (ctx) => {
    const u = needUser(ctx);
    if (config.requireVerifiedEmail && !u.email_verified_at) throw new HttpError(403, 'email_unverified', '이메일 인증을 먼저 완료해주세요. (계정 페이지에서 인증 메일을 다시 받을 수 있어요)');
    if (usage.budgetExceeded()) throw new HttpError(503, 'budget_exceeded', '이번 달 서버 사용 한도에 도달해서 스템 분리를 잠시 쉬고 있어요. 다음 달 초에 다시 열려요. 믹싱·마스터링은 그대로 쓸 수 있어요.');
    const eng = await jobs.checkEngine();
    if (!eng.ok) throw new HttpError(503, 'engine_unavailable', '스템 분리 엔진이 아직 준비되지 않았어요. (' + eng.note + ')');
    const name = sanitizeName(decodeURIComponent(String(ctx.req.headers['x-filename'] || 'song')));
    const ext = path.extname(name).slice(1).toLowerCase();
    if (!AUDIO_EXT.has(ext)) throw new HttpError(400, 'bad_type', '지원하지 않는 형식이에요. (wav, mp3, flac, m4a, ogg)');
    const retention = String(ctx.req.headers['x-retention'] || '');
    if (retention !== 'once' && retention !== '24h') throw new HttpError(400, 'bad_retention', '보관 방식을 선택해주세요.');
    const len = Number(ctx.req.headers['content-length']);
    if (!Number.isFinite(len) || len <= 0) throw new HttpError(411, 'length_required', '파일 크기를 알 수 없어요.');
    if (len > config.maxUploadBytes) throw new HttpError(413, 'too_large', '파일이 너무 커요. (최대 ' + Math.round(config.maxUploadBytes / 1048576) + 'MB)');
    if (jobs.activeCount(u.id) > 0) throw new HttpError(409, 'job_active', '진행 중인 분리 작업이 있어요. 끝난 뒤에 다시 시도해주세요.');
    if (jobs.countSince(u.id, Date.now() - 86400000) >= config.maxJobsPerDay) throw new HttpError(429, 'daily_limit', '오늘 사용할 수 있는 분리 횟수(' + config.maxJobsPerDay + '회)를 모두 썼어요.');

    const { id: fileId, abs } = storage.newFilePath(u.id);
    await receiveUpload(ctx.req, abs, config.maxUploadBytes);
    const dur = await probeDuration(abs);
    if (dur !== null && (!Number.isFinite(dur) || dur <= 0)) { fs.unlinkSync(abs); throw new HttpError(400, 'bad_audio', '오디오 파일을 읽을 수 없어요.'); }
    if (dur !== null && dur > config.maxDurationSec) { fs.unlinkSync(abs); throw new HttpError(413, 'too_long', '곡이 너무 길어요. (최대 ' + Math.round(config.maxDurationSec / 60) + '분)'); }

    const jobId = jobs.create(u.id, { retention, inputName: name, engine: eng.engine });
    storage.register({ id: fileId, userId: u.id, jobId, kind: 'upload', name, abs, size: fs.statSync(abs).size, deleteOnDownload: false });
    storage.audit(u.id, 'upload_received', name, ctx.ip);
    jobs.start();
    return { status: 202, body: { job: jobDto(jobs.get(jobId), storage.listForJob(jobId)) } };
  }, { raw: true });
  add('GET', '/api/jobs', async (ctx) => ({ body: { jobs: jobs.listForUser(needUser(ctx).id).map((j) => jobDto(j, storage.listForJob(j.id))) } }));
  add('GET', '/api/jobs/:id', async (ctx) => { const j = own(ctx, jobs.get(ctx.params.id)); return { body: { job: jobDto(j, storage.listForJob(j.id)) } }; });
  add('POST', '/api/jobs/:id/ack', async (ctx) => {
    const j = own(ctx, jobs.get(ctx.params.id));
    if (j.status !== 'done') throw new HttpError(409, 'not_done', '아직 끝나지 않은 작업이에요.');
    if (j.retention !== 'once') return { body: { ok: true, deleted: 0 } };
    const files = storage.listForJob(j.id);
    files.forEach((f) => storage.removeRow(f, 'deleted_after_download', ctx.ip));
    return { body: { ok: true, deleted: files.length } };
  });
  add('DELETE', '/api/jobs/:id', async (ctx) => {
    const j = own(ctx, jobs.get(ctx.params.id));
    storage.listForJob(j.id).forEach((f) => storage.removeRow(f, 'user_deleted', ctx.ip));
    jobs.remove(j.id);
    return { body: { ok: true } };
  });

  // ---- inquiries ----
  add('POST', '/api/inquiries', async (ctx) => {
    rateLimit('inq:' + ctx.ip, 5, 3600 * 1000);
    const b = ctx.body;
    const email = String(b.email || (ctx.user && ctx.user.email) || '').trim();
    const message = String(b.message || '').trim();
    const category = String(b.category || 'general');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw new HttpError(400, 'bad_email', '답변 받을 이메일을 확인해주세요.');
    if (message.length < 5 || message.length > 5000) throw new HttpError(400, 'bad_message', '문의 내용은 5자 이상 5,000자 이하로 적어주세요.');
    if (!INQUIRY_CATEGORIES.has(category)) throw new HttpError(400, 'bad_category', '문의 종류를 선택해주세요.');
    const name = String(b.name || (ctx.user && ctx.user.name) || '').trim().slice(0, 60);
    const info = qInq.insert.run(ctx.user ? ctx.user.id : null, email, name, category, message, Date.now(), ctx.ip);
    if (config.inquiryWebhook) {
      fetch(config.inquiryWebhook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: '[MixDeck 문의 #' + info.lastInsertRowid + '] ' + category + ' / ' + email + '\n' + message.slice(0, 1500) }), signal: AbortSignal.timeout(5000) }).catch(() => {});
    }
    return { status: 201, body: { ok: true, id: Number(info.lastInsertRowid) } };
  }, { json: true });

  // ---- admin ----
  add('GET', '/api/admin/stats', async (ctx) => {
    needAdmin(ctx);
    const t = storage.totals();
    return { body: { users: qUsers.count.get().n, files: t.n, storageBytes: t.bytes, jobs: jobs.adminCounts(), newInquiries: qInq.countNew.get().n, tracks: tracks.stats(), newReports: tracks.newReports() } };
  });
  add('GET', '/api/admin/usage', async (ctx) => {
    needAdmin(ctx);
    const ym = /^\d{4}-\d{2}$/.test(new URL(ctx.req.url, 'http://x').searchParams.get('month') || '') ? new URL(ctx.req.url, 'http://x').searchParams.get('month') : usage.monthKey();
    return { body: { usage: usage.month(ym), series: usage.series(30) } };
  });
  add('POST', '/api/assistant', async (ctx) => {
    const u = needUser(ctx);
    return { body: await assistant.ask(u, ctx.body, ctx.ip) };
  }, { json: true });
  add('GET', '/api/admin/users', async (ctx) => { needAdmin(ctx); return { body: { users: qUsers.list.all().map((u) => ({ id: u.id, email: u.email, name: u.name, role: u.role, createdAt: u.created_at, lastLoginAt: u.last_login_at, emailVerified: !!u.email_verified_at, blocked: !!u.blocked_at })) } }; });
  add('PATCH', '/api/admin/users/:id', async (ctx) => {
    const me = needAdmin(ctx);
    const target = qUsers.byId.get(Number(ctx.params.id));
    if (!target) throw new HttpError(404, 'not_found', '찾을 수 없어요.');
    if (typeof ctx.body.blocked !== 'boolean') throw new HttpError(400, 'bad_status', '상태 값이 올바르지 않아요.');
    if (target.id === me.id || target.role === 'admin') throw new HttpError(400, 'protected', '관리자 계정은 정지할 수 없어요.');
    auth.setBlocked(target.id, ctx.body.blocked); // blocking also signs the member out everywhere
    storage.audit(target.id, ctx.body.blocked ? 'account_blocked' : 'account_unblocked', 'by admin #' + me.id, ctx.ip);
    return { body: { ok: true } };
  }, { json: true });
  add('GET', '/api/admin/jobs', async (ctx) => { needAdmin(ctx); return { body: { jobs: jobs.adminList().map((j) => ({ id: j.id, email: j.email, status: j.status, progress: j.progress, error: j.error, engine: j.engine, retention: j.retention, createdAt: j.created_at, finishedAt: j.finished_at })) } }; });
  add('GET', '/api/admin/inquiries', async (ctx) => { needAdmin(ctx); return { body: { inquiries: qInq.list.all().map((i) => ({ id: i.id, email: i.email, name: i.name, category: i.category, message: i.message, status: i.status, createdAt: i.created_at })) } }; });
  add('PATCH', '/api/admin/inquiries/:id', async (ctx) => {
    needAdmin(ctx);
    const status = String(ctx.body.status || '');
    if (!['new', 'read', 'done'].includes(status)) throw new HttpError(400, 'bad_status', '상태 값이 올바르지 않아요.');
    qInq.setStatus.run(status, Number(ctx.params.id));
    return { body: { ok: true } };
  }, { json: true });

  return {
    match(method, pathname) {
      for (const r of routes) {
        if (r.method !== method) continue;
        const m = r.re.exec(pathname);
        if (m) return { route: r, params: Object.assign({}, m.groups) };
      }
      return null;
    },
    hasPath(pathname) { return routes.some((r) => r.re.test(pathname)); },
    trackInfo: (id) => tracks.publicInfo(id),
    forgetAddresses: () => tracks.forgetAddresses(),
    readBody: (req) => readJson(req),
  };
}

module.exports = { createRoutes };
