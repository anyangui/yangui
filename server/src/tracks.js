'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const config = require('./config');
const { HttpError, newId, rateLimit } = require('./http-util');

// Public chart. Deliberately separate from the 24 h mastering storage: a track here is public and
// stays until its owner (or an admin, after a report) removes it. No money is handled here.
const AUDIO = { mp3: 'audio/mpeg', m4a: 'audio/mp4', aac: 'audio/aac', ogg: 'audio/ogg', oga: 'audio/ogg', wav: 'audio/wav', flac: 'audio/flac' };
const GENRES = ['pop', 'rock', 'hiphop', 'rnb', 'ballad', 'edm', 'jazz', 'classical', 'folk', 'ost', 'ambient', 'other'];
const COUNTRIES = ['KR', 'US', 'JP', 'CN', 'GB', 'DE', 'FR', 'ES', 'BR', 'IN', 'ID', 'TH', 'VN', 'PH', 'AU', 'CA', 'MX', 'OTHER']; // where the artist is from, as declared by the uploader
const DISCOVER_WINDOW_MS = 72 * 3600 * 1000;
const ORIGINS = ['ai', 'human', 'mixed'];
const PLANS = ['paid_plan', 'human_made', 'licensed']; // 'free_tier' is refused: non-commercial terms
const REPORT_REASONS = ['copyright', 'impersonation', 'spam', 'inappropriate', 'other'];
const PERIODS = { week: 7 * 86400000, month: 30 * 86400000, all: 0 };
const PLAY_DEDUPE_MS = 6 * 3600 * 1000;
const LIKE_WEIGHT = 3;
// Manipulation resistance. A play is always recorded, but how much it counts toward the chart depends on who played it:
const WEIGHT_ANON = 0.5;            // not logged in
const WEIGHT_UNVERIFIED = 0.5;      // logged in, but never confirmed the email address (only when mail is configured)
const NEW_ACCOUNT_MS = 24 * 3600 * 1000; // accounts (and likes from accounts) younger than this count for nothing
const IP_TRACK_CAP = 3;             // counted plays of one track from one network address per 24 h
const IP_DAILY_CAP = 150;           // counted plays from one network address per 24 h, all tracks
// Admin "suspicious pattern" thresholds (last 24 h, per track)
const SUSPECT_MIN_VIEWERS = 15, SUSPECT_LOW_SHARE = 0.6, SUSPECT_IP_RATIO = 0.4;

function createTracks({ db, storage, helpers, add, usage, mailer, settings, log }) {
  const { receiveUpload, probeDuration, needUser, needAdmin, sanitizeName } = helpers;
  const dir = path.join(config.dataDir, 'tracks');
  fs.mkdirSync(dir, { recursive: true });

  const secretFile = path.join(config.dataDir, 'play-secret.key');
  let secret;
  try { secret = fs.readFileSync(secretFile); } catch (e) { secret = crypto.randomBytes(32); fs.writeFileSync(secretFile, secret, { mode: 0o600 }); }
  // keyed hash: a plain hash of an IPv4 address can be reversed by trying all of them
  const pseudonym = (v, len) => crypto.createHmac('sha256', secret).update('id|' + v).digest('hex').slice(0, len);
  const usedNonces = new Map();
  setInterval(() => { const now = Date.now(); for (const [k, t] of usedNonces) if (now - t > 86400000) usedNonces.delete(k); }, 3600 * 1000).unref();

  const q = {
    insert: db.prepare('INSERT INTO tracks (id,user_id,title,artist,genre,mood,vocal,lyrics,composition,tool,country,plan,status,path,mime,size,duration,created_at,rights_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)'),
    byId: db.prepare('SELECT t.*, u.name AS owner_name, u.blocked_at AS owner_blocked FROM tracks t JOIN users u ON u.id = t.user_id WHERE t.id = ?'),
    byUser: db.prepare("SELECT * FROM tracks WHERE user_id = ? AND status != 'removed' ORDER BY created_at DESC"),
    countUser: db.prepare("SELECT COUNT(*) AS n FROM tracks WHERE user_id = ?"),
    countSince: db.prepare('SELECT COUNT(*) AS n FROM tracks WHERE user_id = ? AND created_at > ?'),
    del: db.prepare('DELETE FROM tracks WHERE id = ?'),
    setStatus: db.prepare('UPDATE tracks SET status = ? WHERE id = ?'),
    playRecent: db.prepare('SELECT 1 FROM track_plays WHERE track_id = ? AND viewer = ? AND created_at > ? LIMIT 1'),
    playInsert: db.prepare('INSERT INTO track_plays (track_id, viewer, created_at, weight, ip_hash) VALUES (?,?,?,?,?)'),
    ipTrackCount: db.prepare('SELECT COUNT(*) AS n FROM track_plays WHERE track_id = ? AND ip_hash = ? AND weight > 0 AND created_at > ?'),
    ipDayCount: db.prepare('SELECT COUNT(*) AS n FROM track_plays WHERE ip_hash = ? AND weight > 0 AND created_at > ?'),
    userMeta: db.prepare('SELECT created_at, email_verified_at FROM users WHERE id = ?'),
    suspects: db.prepare(`SELECT p.track_id, COUNT(DISTINCT p.viewer) AS viewers, COUNT(DISTINCT CASE WHEN p.weight < 1 THEN p.viewer END) AS low, COUNT(DISTINCT p.ip_hash) AS ips,
      t.title, t.artist, t.status FROM track_plays p JOIN tracks t ON t.id = p.track_id WHERE p.created_at > ? AND t.status != 'removed' GROUP BY p.track_id HAVING viewers >= ${SUSPECT_MIN_VIEWERS}`),
    likeInsert: db.prepare('INSERT OR IGNORE INTO track_likes (track_id, user_id, created_at) VALUES (?,?,?)'),
    likeDelete: db.prepare('DELETE FROM track_likes WHERE track_id = ? AND user_id = ?'),
    likedBy: db.prepare('SELECT track_id FROM track_likes WHERE user_id = ?'),
    reportInsert: db.prepare('INSERT OR IGNORE INTO track_reports (track_id, reporter, reason, message, created_at) VALUES (?,?,?,?,?)'),
    reportCount: db.prepare(`SELECT COUNT(*) AS n FROM track_reports r JOIN users u ON r.reporter = 'u:' || u.id
      WHERE r.track_id = ? AND r.status = 'new' AND u.created_at <= r.created_at - ${NEW_ACCOUNT_MS}`), // only established members can trigger the automatic hide; every report still reaches the admin
    reportsAll: db.prepare("SELECT r.*, t.title, t.artist, t.status AS track_status, t.user_id AS owner_id FROM track_reports r JOIN tracks t ON t.id = r.track_id ORDER BY r.status = 'new' DESC, r.created_at DESC LIMIT 200"),
    reportsDone: db.prepare("UPDATE track_reports SET status = 'done' WHERE track_id = ?"),
  };

  const ranked = (where, order) => db.prepare(`
    SELECT t.*, u.name AS owner_name,
      (SELECT COALESCE(SUM(w), 0) FROM (SELECT MAX(weight) AS w FROM track_plays p WHERE p.track_id = t.id AND p.created_at >= @since GROUP BY viewer)) AS pc,
      (SELECT COUNT(*) FROM track_likes l JOIN users lu ON lu.id = l.user_id WHERE l.track_id = t.id AND l.created_at >= @since AND lu.created_at <= l.created_at - ${NEW_ACCOUNT_MS}) AS lc,
      (SELECT COUNT(DISTINCT CASE WHEN weight > 0 THEN viewer END) FROM track_plays p WHERE p.track_id = t.id) AS plays_all,
      (SELECT COUNT(*) FROM track_likes l WHERE l.track_id = t.id) AS likes_all
    FROM tracks t JOIN users u ON u.id = t.user_id
    WHERE t.status = 'published' AND u.blocked_at IS NULL ${where}
    ORDER BY ${order} LIMIT @limit OFFSET @offset`);
  const qChart = ranked('AND (@genre = \'\' OR t.genre = @genre) AND (@country = \'\' OR t.country = @country) AND (@q = \'\' OR t.title LIKE @like OR t.artist LIKE @like)', '(pc + ' + LIKE_WEIGHT + ' * lc) DESC, t.created_at DESC');
  // fair exposure for new uploads: only the last 72 h, least-heard first, ties broken at random (not by who uploaded first)
  const qDiscover = ranked('AND t.created_at > @recent '+'AND (@genre = \'\' OR t.genre = @genre) AND (@country = \'\' OR t.country = @country) AND (@q = \'\' OR t.title LIKE @like OR t.artist LIKE @like)', 'plays_all ASC, RANDOM()');
  const qFeatured = ranked('AND t.featured_at IS NOT NULL AND (@genre = \'\' OR t.genre = @genre) AND (@country = \'\' OR t.country = @country) AND (@q = \'\' OR t.title LIKE @like OR t.artist LIKE @like)', 't.featured_at DESC');
  const qNew = ranked('AND (@genre = \'\' OR t.genre = @genre) AND (@country = \'\' OR t.country = @country) AND (@q = \'\' OR t.title LIKE @like OR t.artist LIKE @like)', 't.created_at DESC');
  const qMine = db.prepare(`
    SELECT t.*, u.name AS owner_name,
      (SELECT COUNT(DISTINCT CASE WHEN weight > 0 THEN viewer END) FROM track_plays p WHERE p.track_id = t.id) AS plays_all,
      (SELECT COUNT(*) FROM track_likes l WHERE l.track_id = t.id) AS likes_all
    FROM tracks t JOIN users u ON u.id = t.user_id WHERE t.id = ?`);

  const dto = (t, ctx, liked, extra) => ({
    id: t.id, title: t.title, artist: t.artist, genre: t.genre, mood: t.mood,
    vocal: t.vocal, lyrics: t.lyrics, composition: t.composition, tool: t.tool,
    duration: t.duration, createdAt: t.created_at, country: t.country || '',
    plays: t.plays_all || 0, likes: t.likes_all || 0,
    score: extra && extra.score != null ? extra.score : undefined,
    liked: liked ? liked.has(t.id) : false,
    mine: !!(ctx && ctx.user && ctx.user.id === t.user_id),
    status: ctx && ctx.user && ctx.user.id === t.user_id ? t.status : undefined,
    hideReason: ctx && ctx.user && ctx.user.id === t.user_id && t.status === 'hidden' ? t.hide_reason || '' : undefined, // owner only
  });

  function viewerKey(ctx) {
    return ctx.user ? 'u:' + ctx.user.id : 'a:' + pseudonym(ctx.ip + '|' + String(ctx.req.headers['user-agent'] || ''), 24);
  }
  const sign = (payload) => crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  function makeToken(trackId, viewer) {
    const payload = [trackId, viewer, Date.now(), newId(6)].join('|');
    return Buffer.from(payload).toString('base64url') + '.' + sign(payload);
  }
  function readToken(token, trackId, viewer) {
    const [p, sig] = String(token || '').split('.');
    let payload;
    try { payload = Buffer.from(p || '', 'base64url').toString('utf8'); } catch (e) { payload = ''; }
    const ok = sig && sig.length === sign(payload).length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(sign(payload)));
    const [tid, v, ts, nonce] = payload.split('|');
    if (!ok || tid !== trackId || v !== viewer) throw new HttpError(400, 'bad_token', '재생 확인에 실패했어요.');
    return { ts: Number(ts), nonce };
  }

  function removeTrack(row, reason, ip) {
    try { fs.unlinkSync(row.path); } catch (e) { /* already gone */ }
    q.del.run(row.id);
    storage.audit(row.user_id, reason, 'track:' + row.title + ' (' + row.id + ')', ip);
  }
  const publishedOrOwner = (ctx, row) => {
    if (!row) throw new HttpError(404, 'not_found', '찾을 수 없어요.');
    if ((row.status !== 'published' || row.owner_blocked) && !(ctx.user && (ctx.user.id === row.user_id || ctx.user.role === 'admin'))) throw new HttpError(404, 'not_found', '찾을 수 없어요.');
    return row;
  };
  const clampText = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u001f]+/g, ' ').trim().slice(0, max);

  // ---- publishing ----
  add('POST', '/api/tracks', async (ctx) => {
    const u = needUser(ctx);
    if (!settings.get('chartUploadOpen')) throw new HttpError(503, 'chart_closed', '지금은 차트에 새 곡을 받지 않고 있어요.');
    if (config.requireVerifiedEmail && !u.email_verified_at) throw new HttpError(403, 'email_unverified', '이메일 인증을 먼저 완료해주세요.');
    let meta;
    try { meta = JSON.parse(decodeURIComponent(String(ctx.req.headers['x-meta'] || ''))); } catch (e) { meta = null; }
    if (!meta || typeof meta !== 'object') throw new HttpError(400, 'bad_meta', '곡 정보를 확인해주세요.');
    const title = clampText(meta.title, 100), artist = clampText(meta.artist, 60);
    if (title.length < 1) throw new HttpError(400, 'bad_title', '곡 제목을 입력해주세요.');
    if (artist.length < 1) throw new HttpError(400, 'bad_artist', '아티스트 이름을 입력해주세요.');
    if (!GENRES.includes(meta.genre)) throw new HttpError(400, 'bad_genre', '장르를 선택해주세요.');
    for (const k of ['vocal', 'lyrics', 'composition']) if (!ORIGINS.includes(meta[k])) throw new HttpError(400, 'bad_origin', '보컬·작사·작곡이 AI인지 사람인지 모두 표시해주세요.');
    if (meta.country != null && meta.country !== '' && !COUNTRIES.includes(meta.country)) throw new HttpError(400, 'bad_country', '국가를 다시 선택해주세요.');
    if (meta.plan === 'free_tier') throw new HttpError(400, 'free_tier', '무료 요금제로 만든 곡은 상업적 이용이 제한돼 공개 차트에 등록할 수 없어요. 유료 요금제로 만든 곡이거나 직접 만든 곡이어야 해요.');
    if (!PLANS.includes(meta.plan)) throw new HttpError(400, 'bad_plan', '곡의 권리 상태를 선택해주세요.');
    if (meta.rights !== true) throw new HttpError(400, 'rights_required', '이 곡을 공개할 권리가 있다는 것에 동의해주세요.');
    const name = sanitizeName(decodeURIComponent(String(ctx.req.headers['x-filename'] || 'track')));
    const ext = path.extname(name).slice(1).toLowerCase();
    if (!AUDIO[ext]) throw new HttpError(400, 'bad_type', '지원하지 않는 형식이에요. (mp3, m4a, ogg, wav, flac)');
    const len = Number(ctx.req.headers['content-length']);
    if (!Number.isFinite(len) || len <= 0) throw new HttpError(411, 'length_required', '파일 크기를 알 수 없어요.');
    if (len > config.maxTrackBytes) throw new HttpError(413, 'too_large', '파일이 너무 커요. (최대 ' + Math.round(config.maxTrackBytes / 1048576) + 'MB)');
    if (q.countUser.get(u.id).n >= config.maxTracksPerUser) throw new HttpError(409, 'track_limit', '등록할 수 있는 곡 수(' + config.maxTracksPerUser + '곡)를 다 채웠어요. 안 쓰는 곡을 삭제해주세요.');
    if (q.countSince.get(u.id, Date.now() - 86400000).n >= settings.get('maxTrackUploadsPerDay')) throw new HttpError(429, 'daily_limit', '하루에 등록할 수 있는 곡 수(' + settings.get('maxTrackUploadsPerDay') + '곡)를 넘었어요.');
    rateLimit('track-up:' + u.id, 10, 3600 * 1000);

    const id = newId(10);
    const abs = path.join(dir, id);
    await receiveUpload(ctx.req, abs, config.maxTrackBytes);
    const dur = await probeDuration(abs);
    const reject = (status, code, msg) => { try { fs.unlinkSync(abs); } catch (e) { /* none */ } throw new HttpError(status, code, msg); };
    if (dur !== null && (!Number.isFinite(dur) || dur <= 0)) reject(400, 'bad_audio', '오디오 파일을 읽을 수 없어요.');
    if (dur !== null && dur < 10) reject(400, 'too_short', '10초보다 짧은 곡은 등록할 수 없어요.');
    if (dur !== null && dur > config.maxTrackSec) reject(413, 'too_long', '곡이 너무 길어요. (최대 ' + Math.round(config.maxTrackSec / 60) + '분)');
    const now = Date.now();
    q.insert.run(id, u.id, title, artist, meta.genre, clampText(meta.mood, 30), meta.vocal, meta.lyrics, meta.composition, clampText(meta.tool, 60), meta.country || '', meta.plan, 'published', abs, AUDIO[ext], fs.statSync(abs).size, dur, now, now);
    storage.audit(u.id, 'track_published', title + ' (' + id + ')', ctx.ip);
    return { status: 201, body: { track: dto(qMine.get(id), ctx) } };
  }, { raw: true });

  add('GET', '/api/me/tracks', async (ctx) => {
    const u = needUser(ctx);
    return { body: { tracks: q.byUser.all(u.id).map((t) => dto(qMine.get(t.id), ctx)) } };
  });
  add('DELETE', '/api/tracks/:id', async (ctx) => {
    const u = needUser(ctx);
    const row = q.byId.get(ctx.params.id);
    if (!row || row.user_id !== u.id) throw new HttpError(404, 'not_found', '찾을 수 없어요.');
    removeTrack(row, 'track_deleted', ctx.ip);
    return { body: { ok: true } };
  });

  // ---- browsing ----
  add('GET', '/api/tracks', async (ctx) => {
    const url = new URL(ctx.req.url, 'http://x');
    const sortParam = url.searchParams.get('sort');
    const sort = sortParam === 'new' ? 'new' : sortParam === 'discover' || sortParam === 'featured' ? sortParam : 'chart';
    const country = COUNTRIES.includes(url.searchParams.get('country')) ? url.searchParams.get('country') : '';
    const period = PERIODS[url.searchParams.get('period')] !== undefined ? url.searchParams.get('period') : 'week';
    const genre = GENRES.includes(url.searchParams.get('genre')) ? url.searchParams.get('genre') : '';
    const text = clampText(url.searchParams.get('q'), 60).replace(/[%_\\]/g, ' ').trim();
    const limit = Math.min(100, Math.max(1, Number(url.searchParams.get('limit')) || 50));
    const offset = Math.max(0, Number(url.searchParams.get('offset')) || 0);
    const since = PERIODS[period] ? Date.now() - PERIODS[period] : 0;
    const params = { since, genre, country, q: text, like: '%' + text + '%', limit, offset };
    const rows = sort === 'discover' ? qDiscover.all({ ...params, since: 0, recent: Date.now() - DISCOVER_WINDOW_MS })
      : (sort === 'new' ? qNew : sort === 'featured' ? qFeatured : qChart).all(params);
    const liked = ctx.user ? new Set(q.likedBy.all(ctx.user.id).map((r) => r.track_id)) : null;
    return { body: { sort, period, tracks: rows.map((t) => dto(t, ctx, liked, { score: t.pc + LIKE_WEIGHT * t.lc })) } };
  });
  add('GET', '/api/tracks/:id', async (ctx) => {
    const row = publishedOrOwner(ctx, q.byId.get(ctx.params.id));
    const liked = ctx.user ? new Set(q.likedBy.all(ctx.user.id).map((r) => r.track_id)) : null;
    return { body: { track: dto(qMine.get(row.id), ctx, liked) } };
  });
  add('GET', '/api/tracks/:id/stream', async (ctx) => {
    const row = publishedOrOwner(ctx, q.byId.get(ctx.params.id));
    let stat;
    try { stat = fs.statSync(row.path); } catch (e) { throw new HttpError(410, 'gone', '파일을 찾을 수 없어요.'); }
    const range = /^bytes=(\d*)-(\d*)$/.exec(String(ctx.req.headers.range || ''));
    let start = 0, end = stat.size - 1, status = 200;
    const headers = { 'Content-Type': row.mime, 'Accept-Ranges': 'bytes', 'Cache-Control': 'private, max-age=0' };
    if (range && (range[1] || range[2])) {
      if (range[1] === '') { start = Math.max(0, stat.size - Number(range[2])); } else { start = Number(range[1]); if (range[2]) end = Math.min(end, Number(range[2])); }
      if (start > end || start >= stat.size) { ctx.res.writeHead(416, { 'Content-Range': 'bytes */' + stat.size }); ctx.res.end(); return { handled: true }; }
      status = 206; headers['Content-Range'] = 'bytes ' + start + '-' + end + '/' + stat.size;
    }
    headers['Content-Length'] = end - start + 1;
    ctx.res.writeHead(status, headers);
    if (ctx.req.method === 'HEAD') { ctx.res.end(); return { handled: true }; }
    let sent = 0;
    const rs = fs.createReadStream(row.path, { start, end });
    rs.on('data', (c) => { sent += c.length; });
    // count what was actually written to the client, including aborted/partial Range requests
    ctx.res.on('close', () => { usage.add('stream_bytes', sent); if (start === 0 || status === 200) usage.add('stream_requests', 1); });
    rs.pipe(ctx.res);
    return { handled: true };
  });

  // ---- plays: a play only counts after the listener actually listened (server-timed), once per 6 h per viewer ----
  add('POST', '/api/tracks/:id/play-start', async (ctx) => {
    const row = publishedOrOwner(ctx, q.byId.get(ctx.params.id));
    rateLimit('play-start:' + ctx.ip, 120, 3600 * 1000);
    const viewer = viewerKey(ctx);
    return { body: { token: makeToken(row.id, viewer), minSeconds: Math.min(30, Math.max(5, Math.floor((row.duration || 60) / 2))) } };
  });
  add('POST', '/api/tracks/:id/play', async (ctx) => {
    const row = publishedOrOwner(ctx, q.byId.get(ctx.params.id));
    rateLimit('play:' + ctx.ip, 60, 3600 * 1000);
    const viewer = viewerKey(ctx);
    const { ts, nonce } = readToken(ctx.body.token, row.id, viewer);
    const minMs = Math.min(30, Math.max(5, Math.floor((row.duration || 60) / 2))) * 1000;
    if (Date.now() - ts < minMs - 1000) throw new HttpError(400, 'too_early', '아직 충분히 듣지 않았어요.');
    if (Date.now() - ts > 86400000 || usedNonces.has(nonce)) throw new HttpError(400, 'bad_token', '재생 확인에 실패했어요.');
    usedNonces.set(nonce, Date.now());
    const own = ctx.user && ctx.user.id === row.user_id;
    if (own || q.playRecent.get(row.id, viewer, Date.now() - PLAY_DEDUPE_MS)) return { body: { ok: true, counted: false } };
    // how much this play is worth: always recorded, but new/anonymous/same-address plays count for less or nothing
    const now = Date.now();
    const ipHash = pseudonym(ctx.ip, 16);
    let weight = WEIGHT_ANON;
    if (ctx.user) {
      const um = q.userMeta.get(ctx.user.id);
      weight = now - um.created_at < NEW_ACCOUNT_MS ? 0 : (!um.email_verified_at && mailer && mailer.available() ? WEIGHT_UNVERIFIED : 1);
    }
    if (q.ipTrackCount.get(row.id, ipHash, now - 86400000).n >= IP_TRACK_CAP || q.ipDayCount.get(ipHash, now - 86400000).n >= IP_DAILY_CAP) weight = 0;
    q.playInsert.run(row.id, viewer, now, weight, ipHash);
    return { body: { ok: true, counted: weight > 0 } };
  }, { json: true });

  // ---- likes & reports ----
  add('POST', '/api/tracks/:id/like', async (ctx) => {
    const u = needUser(ctx); const row = publishedOrOwner(ctx, q.byId.get(ctx.params.id));
    rateLimit('like:' + u.id, 120, 3600 * 1000);
    if (row.user_id !== u.id) q.likeInsert.run(row.id, u.id, Date.now());
    return { body: { ok: true } };
  });
  add('DELETE', '/api/tracks/:id/like', async (ctx) => { const u = needUser(ctx); q.likeDelete.run(ctx.params.id, u.id); return { body: { ok: true } }; });
  add('POST', '/api/tracks/:id/report', async (ctx) => {
    rateLimit('report:' + ctx.ip, 10, 3600 * 1000);
    const row = q.byId.get(ctx.params.id);
    if (!row || row.status === 'removed') throw new HttpError(404, 'not_found', '찾을 수 없어요.');
    const reason = String(ctx.body.reason || '');
    if (!REPORT_REASONS.includes(reason)) throw new HttpError(400, 'bad_reason', '신고 사유를 선택해주세요.');
    const reporter = ctx.user ? 'u:' + ctx.user.id : 'a:' + pseudonym(ctx.ip, 16);
    q.reportInsert.run(row.id, reporter, reason, clampText(ctx.body.message, 1000), Date.now());
    let hidden = false;
    if (row.status === 'published' && q.reportCount.get(row.id).n >= config.reportsToHide) { q.setStatus.run('hidden', row.id); hidden = true; storage.audit(row.user_id, 'track_auto_hidden', row.title + ' (' + row.id + ')', ''); }
    if (config.inquiryWebhook) {
      fetch(config.inquiryWebhook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: '[MixDeck 곡 신고] ' + reason + ' / ' + row.title + ' (' + row.id + ')' + (hidden ? ' — 자동 비공개' : '') }), signal: AbortSignal.timeout(5000) }).catch(() => {});
    }
    return { status: 201, body: { ok: true } };
  }, { json: true });

  function suspicious() {
    const rows = q.suspects.all(Date.now() - 86400000).map((r) => ({ trackId: r.track_id, title: r.title, artist: r.artist, status: r.status, viewers: r.viewers, lowTrustShare: Math.round(r.low / r.viewers * 100) / 100, distinctAddresses: r.ips, addressRatio: Math.round(r.ips / r.viewers * 100) / 100 }));
    return rows.filter((r) => r.lowTrustShare >= SUSPECT_LOW_SHARE || r.addressRatio <= SUSPECT_IP_RATIO);
  }
  const adminTracks = (where) => db.prepare(`SELECT t.*, u.email AS owner_email,
      (SELECT COUNT(DISTINCT CASE WHEN weight > 0 THEN viewer END) FROM track_plays p WHERE p.track_id = t.id) AS plays_all,
      (SELECT COUNT(*) FROM track_likes l WHERE l.track_id = t.id) AS likes_all,
      (SELECT COUNT(*) FROM track_reports r WHERE r.track_id = t.id) AS reports_all
    FROM tracks t JOIN users u ON u.id = t.user_id WHERE ${where}`);
  const ADMIN_MATCH = "(@status = '' OR (@status = 'featured' AND t.featured_at IS NOT NULL) OR t.status = @status) AND (@q = '' OR t.title LIKE @like OR t.artist LIKE @like OR u.email LIKE @like)";
  const qAdminList = adminTracks(ADMIN_MATCH + ' ORDER BY t.created_at DESC LIMIT @limit OFFSET @offset');
  const qAdminCount = db.prepare('SELECT COUNT(*) AS n FROM tracks t JOIN users u ON u.id = t.user_id WHERE ' + ADMIN_MATCH);
  const qAdminUser = adminTracks('t.user_id = ? ORDER BY t.created_at DESC LIMIT 50');
  const adminDto = (t) => ({ id: t.id, title: t.title, artist: t.artist, genre: t.genre, country: t.country, vocal: t.vocal, lyrics: t.lyrics, composition: t.composition, tool: t.tool, plan: t.plan, status: t.status, featured: !!t.featured_at, duration: t.duration, size: t.size, createdAt: t.created_at, ownerId: t.user_id, ownerEmail: t.owner_email, plays: t.plays_all, likes: t.likes_all, reports: t.reports_all });
  const setFeatured = db.prepare('UPDATE tracks SET featured_at = ? WHERE id = ?');
  const setHideReason = db.prepare('UPDATE tracks SET hide_reason = ? WHERE id = ?');
  const ownerMail = db.prepare('SELECT email, name FROM users WHERE id = ?');

  // ---- admin moderation ----
  add('GET', '/api/admin/tracks', async (ctx) => {
    needAdmin(ctx);
    const p = new URL(ctx.req.url, 'http://x').searchParams;
    const text = clampText(p.get('q'), 60).replace(/[%_\\]/g, ' ').trim();
    const match = { status: ['published', 'hidden', 'featured'].includes(p.get('status')) ? p.get('status') : '', q: text, like: '%' + text + '%' };
    const limit = Math.min(200, Math.max(1, Number(p.get('limit')) || 50)), offset = Math.max(0, Math.floor(Number(p.get('offset'))) || 0);
    return { body: { tracks: qAdminList.all({ ...match, limit, offset }).map(adminDto), total: qAdminCount.get(match).n } };
  });
  add('GET', '/api/admin/reports', async (ctx) => {
    needAdmin(ctx);
    return { body: { reports: q.reportsAll.all().map((r) => ({ id: r.id, trackId: r.track_id, title: r.title, artist: r.artist, trackStatus: r.track_status, reason: r.reason, message: r.message, status: r.status, createdAt: r.created_at })) } };
  });
  add('GET', '/api/admin/suspicious', async (ctx) => {
    needAdmin(ctx);
    const flagged = suspicious();
    return { body: { windowHours: 24, thresholds: { minViewers: SUSPECT_MIN_VIEWERS, lowTrustShare: SUSPECT_LOW_SHARE, addressRatio: SUSPECT_IP_RATIO }, tracks: flagged } };
  });
  add('PATCH', '/api/admin/tracks/:id', async (ctx) => {
    const me = needAdmin(ctx), b = ctx.body;
    const row = q.byId.get(ctx.params.id);
    if (!row) throw new HttpError(404, 'not_found', '찾을 수 없어요.');
    if (b.featured !== undefined) {
      if (typeof b.featured !== 'boolean') throw new HttpError(400, 'bad_status', '상태 값이 올바르지 않아요.');
      if (b.featured && row.status !== 'published') throw new HttpError(400, 'bad_status', '공개 중인 곡만 추천할 수 있어요.');
      setFeatured.run(b.featured ? Date.now() : null, row.id);
      log.add(me, b.featured ? 'track_featured' : 'track_unfeatured', row.title, row.id);
      return { body: { ok: true } };
    }
    const status = String(b.status || '');
    if (!['published', 'hidden', 'removed'].includes(status)) throw new HttpError(400, 'bad_status', '상태 값이 올바르지 않아요.');
    const reason = clampText(b.reason, 300), owner = ownerMail.get(row.user_id);
    if (status === 'removed') removeTrack(row, 'track_removed_by_admin', ctx.ip);
    else { q.setStatus.run(status, row.id); setHideReason.run(status === 'hidden' ? reason || null : null, row.id); if (status === 'hidden') setFeatured.run(null, row.id); }
    q.reportsDone.run(row.id);
    log.add(me, 'track_' + status, row.title, row.id + (reason ? ' / ' + reason : ''));
    let notified = false;
    if (b.notify === true && status !== 'published' && owner && mailer && mailer.available()) {
      notified = await mailer.send({ to: owner.email, subject: '[MixDeck AI] 올리신 곡이 ' + (status === 'hidden' ? '비공개로 바뀌었어요' : '삭제됐어요'), text:
        (owner.name || '회원') + '님, 안녕하세요.\n\n차트에 올리신 곡 "' + row.title + '"이(가) 운영자 확인 후 ' + (status === 'hidden' ? '비공개로 전환됐어요.' : '삭제됐어요.') + (reason ? '\n사유: ' + reason : '') +
        '\n\n이의가 있으시면 사이트의 문의하기로 알려주세요.\n— MixDeck AI' }).then(() => true, (e) => { console.error('owner mail failed:', e.message); return false; });
    }
    return { body: { ok: true, notified } };
  }, { json: true });

  return {
    removeUserTracks(userId, reason, ip) {
      const rows = q.byUser.all(userId);
      rows.forEach((r) => removeTrack(r, reason, ip));
      return rows.length;
    },
    forgetAddresses: () => db.prepare("UPDATE track_plays SET ip_hash = '' WHERE ip_hash != '' AND created_at < ?").run(Date.now() - 48 * 3600 * 1000).changes,
    suspicious,
    adminForUser: (userId) => qAdminUser.all(userId).map(adminDto),
    newReports: () => db.prepare("SELECT COUNT(DISTINCT track_id) AS n FROM track_reports WHERE status = 'new'").get().n,
    // minimal public facts for the share page (no file path, no owner)
    publicInfo(id) {
      const t = q.byId.get(String(id));
      return t && t.status === 'published' && !t.owner_blocked ? { id: t.id, title: t.title, artist: t.artist, genre: t.genre, vocal: t.vocal, lyrics: t.lyrics, composition: t.composition, country: t.country || '' } : null;
    },
    stats: () => db.prepare("SELECT COUNT(*) AS n FROM tracks WHERE status = 'published'").get().n,
  };
}

module.exports = { createTracks, GENRES, COUNTRIES };
