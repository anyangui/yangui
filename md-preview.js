/* Preview mode: lets the signup -> login -> account -> admin screens be tried where no MixDeck server exists (the
   shared preview page, a file opened from disk, or any static copy opened with ?preview=1). md-client.js loads this only
   then; a real server never uses it. Everything here is sample data kept in this browser. Passwords are never read or
   stored: the password boxes are filled with a fixed sample value and locked. */
(function () {
  var KEY = 'mixdeck_preview_v3', H = 3600000, D = 24 * H, SAMPLE_PW = 'preview-only';
  var now = Date.now();
  function seed() {
    return {
      me: null, nextId: 10,
      users: [
        { id: 1, email: 'admin@example.com', name: '예시 관리자', role: 'admin', createdAt: now - 40 * D, lastLoginAt: now - 2 * H, emailVerified: true, blocked: false },
        { id: 2, email: 'member1@example.com', name: '예시 회원 1', role: 'user', createdAt: now - 12 * D, lastLoginAt: now - 5 * H, emailVerified: true, blocked: false },
        { id: 3, email: 'member2@example.com', name: '예시 회원 2', role: 'user', createdAt: now - 3 * D, lastLoginAt: now - D, emailVerified: false, blocked: false }
      ],
      inquiries: [
        { id: 1, email: 'member1@example.com', name: '예시 회원 1', category: 'bug', message: '(예시 문의) 스템 분리가 중간에 멈췄어요.', status: 'new', createdAt: now - 3 * H, userId: 2 },
        { id: 3, userId: 2, email: 'member1@example.com', name: '예시 회원 1', category: 'general', message: '(예시 문의) 마스터링한 곡을 차트에 올리려면 어떻게 하나요?', status: 'done', createdAt: now - 4 * D, reply: '(예시 답변) 스튜디오에서 내보낸 뒤 "차트에 올리기"를 누르시면 돼요.', repliedAt: now - 3 * D },
        { id: 2, email: 'visitor@example.com', name: '', category: 'business', message: '(예시 문의) 제휴 문의드립니다.', status: 'read', createdAt: now - 2 * D }
      ],
      tracks: [
        { id: 'a1a1a1a1a1a1a1a1a1a1', userId: 2, title: '예시 곡 A', artist: '예시 회원 1', genre: 'ballad', country: 'KR', mood: '', vocal: 'ai', lyrics: 'human', composition: 'ai', tool: 'Suno', duration: 30, createdAt: now - 2 * D, plays: 24, likes: 5, liked: false, status: 'published' },
        { id: 'b2b2b2b2b2b2b2b2b2b2', userId: 3, title: '예시 곡 B', artist: '예시 회원 2', genre: 'edm', country: 'US', mood: '', vocal: 'ai', lyrics: 'ai', composition: 'ai', tool: '', duration: 30, createdAt: now - 9 * D, plays: 11, likes: 2, liked: false, status: 'published' }
      ],
      reports: [{ id: 1, trackId: 'b2b2b2b2b2b2b2b2b2b2', reason: 'copyright', message: '(예시 신고) 제 곡과 비슷해요.', status: 'new', createdAt: now - 6 * H }],
      notices: [{ id: 1, title: '(예시 공지) 베타 서비스 안내', body: '베타 기간에는 모든 기능이 무료예요.', level: 'info', active: true, endsAt: null, createdAt: now - D }],
      settings: { signupOpen: true, separationOpen: true, chartUploadOpen: true, assistantOpen: true, maxJobsPerDay: 10, maxTrackUploadsPerDay: 5, assistantPerDay: 30 },
      jobs: [{ id: 'j1', userId: 2, email: 'member1@example.com', status: 'done', engine: 'demucs-htdemucs', retention: 'once', createdAt: now - 4 * H, startedAt: now - 4 * H, finishedAt: now - 4 * H + 210e3 }, { id: 'j2', userId: 3, email: 'member2@example.com', status: 'failed', engine: 'demucs-htdemucs', retention: '24h', error: '(예시) 오디오를 읽을 수 없어요.', createdAt: now - 9 * H, startedAt: now - 9 * H, finishedAt: now - 9 * H + 8e3 }],
      log: [{ id: 1, admin: 'admin@example.com', action: 'notice_created', target: '(예시 공지) 베타 서비스 안내', detail: '', at: now - D }]
    };
  }
  var S;
  try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { S = null; }
  if (!S || !Array.isArray(S.users) || !S.settings) S = seed();
  function log(action, target, detail) { var u = me(); S.log.unshift({ id: S.nextId++, admin: u ? u.email : '', action: action, target: String(target || ''), detail: String(detail || ''), at: Date.now() }); save(); }
  function syncHealth() { var h = window.MDPreview && window.MDPreview.health; if (h) { h.signupOpen = S.settings.signupOpen; h.chartUploadOpen = S.settings.chartUploadOpen; h.notices = S.notices.filter(function (n) { return n.active && (!n.endsAt || n.endsAt > Date.now()); }).slice(0, 3); } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* in-memory only */ } }
  function fail(status, code, msg) { var e = new Error(msg); e.status = status; e.code = code; throw e; }
  function me() { return S.users.filter(function (u) { return u.id === S.me; })[0] || null; }
  function need() { return me() || fail(401, 'login_required', '로그인이 필요해요.'); }
  function admin() { var u = need(); if (u.role !== 'admin') fail(403, 'forbidden', '권한이 없어요.'); return u; }
  function track(id) { return S.tracks.filter(function (t) { return t.id === id && t.status !== 'removed'; })[0] || fail(404, 'not_found', '찾을 수 없어요.'); }
  function dto(t) { var u = me(), mine = !!u && u.id === t.userId; return Object.assign({}, t, { mine: mine, score: t.plays + 3 * t.likes }); }

  // uploaded songs stay in this browser so they can be played back after changing pages
  function audioStore(mode, fn) {
    return new Promise(function (res) {
      if (!window.indexedDB) return res(null);
      var q = indexedDB.open('mixdeck-preview-audio', 1);
      q.onupgradeneeded = function () { q.result.createObjectStore('a'); }; q.onerror = function () { res(null); };
      q.onsuccess = function () { var tx = q.result.transaction('a', mode), r = fn(tx.objectStore('a')); tx.oncomplete = function () { res(r.result || null); q.result.close(); }; tx.onerror = function () { res(null); }; };
    });
  }
  async function trackUrl(id) {
    var f = await audioStore('readonly', function (st) { return st.get(id); });
    if (!f) { var k = S.tracks.map(function (t) { return t.id; }).indexOf(id); f = window.MD.demoSong(30, 3 + Math.max(0, k) * 4); }
    return URL.createObjectURL(f);
  }

  function handle(method, path, o) {
    var url = new URL(path, 'http://x'), p = url.pathname, b = o.json || {}, m, u, t;
    var is = function (k) { return method + ' ' + p === k; };
    if (is('GET /api/me')) return { user: me() };
    if (is('POST /api/auth/signup')) {
      if (!S.settings.signupOpen) fail(403, 'signup_closed', '지금은 새 회원가입을 받지 않고 있어요.');
      var email = String(b.email || '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) fail(400, 'bad_email', '이메일 형식을 확인해주세요.');
      if (S.users.some(function (x) { return x.email === email; })) fail(409, 'email_taken', '이미 가입된 이메일이에요.');
      u = { id: S.nextId++, email: email, name: String(b.name || '').trim().slice(0, 60), role: 'user', own: true, createdAt: Date.now(), lastLoginAt: Date.now(), emailVerified: false, blocked: false };
      S.users.unshift(u); S.me = u.id; save(); return { user: u };
    }
    if (is('POST /api/auth/login')) {
      u = S.users.filter(function (x) { return x.email === String(b.email || '').trim().toLowerCase(); })[0];
      if (!u) fail(401, 'bad_credentials', '미리보기에 없는 이메일이에요. 먼저 가입해 주세요.');
      if (u.blocked) fail(403, 'account_blocked', '이용이 정지된 계정이에요. 문의하기로 연락해주세요.');
      u.lastLoginAt = Date.now(); S.me = u.id; save(); return { user: u };
    }
    if (is('POST /api/auth/logout')) { S.me = null; save(); return { ok: true }; }
    if (is('PATCH /api/me')) { u = need(); u.name = String(b.name || '').trim().slice(0, 60); save(); return { user: u }; }
    if (is('DELETE /api/me')) { u = need(); S.users = S.users.filter(function (x) { return x !== u; }); S.tracks = S.tracks.filter(function (x) { return x.userId !== u.id; }); S.me = null; save(); return { ok: true }; }
    if (is('GET /api/jobs')) { need(); return { jobs: [] }; }
    if (is('GET /api/files')) { need(); return { files: [] }; }
    if (is('GET /api/audit')) { need(); return { entries: [] }; }
    if (is('POST /api/inquiries')) { u = me(); S.inquiries.unshift({ id: S.nextId++, userId: u ? u.id : null, email: b.email, name: b.name || '', category: b.category || 'general', message: String(b.message || ''), status: 'new', createdAt: Date.now() }); save(); return { ok: true }; }

    if (is('GET /api/tracks')) {
      var q = url.searchParams, sort = q.get('sort'), list = S.tracks.filter(function (x) {
        return x.status === 'published' && !S.users.some(function (y) { return y.id === x.userId && y.blocked; }) && (!q.get('genre') || x.genre === q.get('genre')) && (!q.get('country') || x.country === q.get('country')) &&
          (!q.get('q') || (x.title + ' ' + x.artist).toLowerCase().indexOf(q.get('q').toLowerCase()) >= 0) && (sort !== 'discover' || Date.now() - x.createdAt < 3 * D) && (sort !== 'featured' || x.featured);
      }).map(dto);
      list.sort(function (a, c) { return sort === 'new' ? c.createdAt - a.createdAt : sort === 'discover' ? a.plays - c.plays : c.score - a.score; });
      return { tracks: list };
    }
    if (is('GET /api/me/inquiries')) { u = need(); return { inquiries: S.inquiries.filter(function (x) { return x.userId === u.id; }).map(function (x) { return { id: x.id, category: x.category, message: x.message, status: x.status, reply: x.reply || '', repliedAt: x.repliedAt, createdAt: x.createdAt }; }) }; }
    if (is('GET /api/me/tracks')) { u = need(); return { tracks: S.tracks.filter(function (x) { return x.userId === u.id && x.status !== 'removed'; }).map(dto) }; }
    if (is('POST /api/tracks')) {
      u = need(); var meta = JSON.parse(decodeURIComponent((o.headers || {})['X-Meta'] || '%7B%7D'));
      t = { id: (Date.now().toString(16) + '00000000000000000000').slice(0, 20), userId: u.id, title: meta.title, artist: meta.artist, genre: meta.genre, country: meta.country || '', mood: meta.mood || '', vocal: meta.vocal, lyrics: meta.lyrics, composition: meta.composition, tool: meta.tool || '', duration: 0, createdAt: Date.now(), plays: 0, likes: 0, liked: false, status: 'published' };
      S.tracks.unshift(t); save(); if (o.body) audioStore('readwrite', function (st) { return st.put(o.body, t.id); });
      return { track: dto(t) };
    }
    if ((m = /^\/api\/tracks\/([0-9a-f]+)(?:\/([a-z-]+))?$/.exec(p))) {
      t = track(m[1]);
      if (!m[2] && method === 'GET') return { track: dto(t) };
      if (!m[2] && method === 'DELETE') { S.tracks.splice(S.tracks.indexOf(t), 1); save(); return { ok: true }; }
      if (m[2] === 'play-start') return { token: t.id, minSeconds: 15 };
      if (m[2] === 'play') { t.plays += 1; save(); return { counted: true }; }
      if (m[2] === 'like') { need(); var on = method === 'POST'; if (on !== t.liked) { t.liked = on; t.likes += on ? 1 : -1; save(); } return { ok: true }; }
      if (m[2] === 'report') { S.reports.unshift({ id: S.nextId++, trackId: t.id, reason: b.reason, message: b.message || '', status: 'new', createdAt: Date.now() }); save(); return { ok: true }; }
    }

    if (p.indexOf('/api/admin/') === 0) {
      var self = admin(), newInq = S.inquiries.filter(function (x) { return x.status === 'new'; }).length;
      if (is('GET /api/admin/stats')) return { users: S.users.length, files: 3, storageBytes: 148e6, jobs: [{ status: 'done', n: 7 }, { status: 'failed', n: 1 }], newInquiries: newInq, tracks: S.tracks.length, newReports: S.reports.filter(function (x) { return x.status === 'new'; }).length };
      var aq = url.searchParams, has = function (v) { return !aq.get('q') || v.toLowerCase().indexOf(aq.get('q').toLowerCase()) >= 0; };
      var ut = function (id) { return S.tracks.filter(function (x) { return x.userId === id && x.status !== 'removed'; }); }, uj = function (id) { return S.jobs.filter(function (x) { return x.userId === id; }); };
      var ad = function (x) { var o = S.users.filter(function (y) { return y.id === x.userId; })[0]; return Object.assign({ plan: 'paid_plan' }, x, { ownerId: x.userId, ownerEmail: o ? o.email : '', reports: S.reports.filter(function (r) { return r.trackId === x.id; }).length }); };
      var ud = function (x) { return Object.assign({}, x, { tracks: ut(x.id).length, jobs: uj(x.id).length, hasNote: !!x.note }); };
      if (is('GET /api/admin/users')) { var f = aq.get('filter'), ul = S.users.filter(function (x) { return has(x.email + ' ' + x.name) && (f === 'blocked' ? x.blocked : f === 'unverified' ? !x.emailVerified : f === 'admin' ? x.role === 'admin' : f === 'new7' ? Date.now() - x.createdAt < 7 * D : true); }); if (aq.get('export')) log('members_exported', f, ul.length + '명'); return { users: ul.map(ud), total: ul.length }; }
      if (is('GET /api/admin/inquiries')) return { inquiries: S.inquiries.filter(function (x) { return (!aq.get('status') || x.status === aq.get('status')) && has(x.email + ' ' + x.message + ' ' + x.name); }) };
      if (is('GET /api/admin/tracks')) { var s2 = aq.get('status'), tl = S.tracks.filter(function (x) { return x.status !== 'removed' && (!s2 || (s2 === 'featured' ? x.featured : x.status === s2)); }).map(ad).filter(function (x) { return has(x.title + ' ' + x.artist + ' ' + x.ownerEmail); }); return { tracks: tl, total: tl.length }; }
      if (is('GET /api/admin/jobs')) return { jobs: S.jobs };
      if (is('GET /api/admin/notices')) return { notices: S.notices };
      if (is('GET /api/admin/settings')) return { settings: S.settings };
      if (is('GET /api/admin/log')) return { entries: S.log.slice(Number(aq.get('offset')) || 0, (Number(aq.get('offset')) || 0) + (Number(aq.get('limit')) || 50)) };
      if (is('GET /api/admin/overview')) {
        // every figure comes from the sample rows, so the dashboard agrees with the other tabs
        var KST = 9 * H, today = Math.floor((now + KST) / D), days = [], zero = function () { return days.map(function () { return 0; }); };
        var slot = function (t) { return 29 - (today - Math.floor((t + KST) / D)); };
        for (var n = 29; n >= 0; n--) days.push(new Date((today - n) * D).toISOString().slice(0, 10));
        var perDay = function (rows) { var a = zero(); rows.forEach(function (r) { var k = slot(r.createdAt); if (k >= 0 && k < 30) a[k]++; }); return a; };
        var se = { signups: perDay(S.users), plays: zero(), tracks: perDay(S.tracks), jobs: perDay(S.jobs) }, wk = {}, add = function (x, y) { return x + y; };
        S.tracks.forEach(function (t) { var from = Math.max(0, slot(t.createdAt)), len = 30 - from; for (var k = 0; k < t.plays; k++) se.plays[from + k % len]++; });
        Object.keys(se).forEach(function (k) { wk[k] = { now: se[k].slice(23).reduce(add, 0), prev: se[k].slice(16, 23).reduce(add, 0) }; });
        var ni = S.inquiries.filter(function (x) { return x.status === 'new'; });
        return { todo: { newInquiries: ni.length, oldestInquiryAt: ni.length ? Math.min.apply(null, ni.map(function (x) { return x.createdAt; })) : null, newReports: S.reports.filter(function (x) { return x.status === 'new'; }).length, hiddenTracks: S.tracks.filter(function (x) { return x.status === 'hidden'; }).length, failedJobs: S.jobs.filter(function (x) { return x.status === 'failed'; }).length, suspicious: 0 },
          totals: { users: S.users.length, active7: S.users.filter(function (u) { return u.lastLoginAt > now - 7 * D; }).length, tracks: S.tracks.length }, week: wk, days: days, series: se,
          system: { mail: false, separation: { ok: false, engine: 'preview', note: '미리보기라 연결되지 않았어요' }, assistant: false, disk: { freeBytes: 38e9, totalBytes: 50e9 }, dbBytes: 2.1e6, backupAt: null, backupConfigured: false, uptimeSec: 3 * 86400, node: '(예시)' } };
      }
      if (is('PATCH /api/admin/settings')) { Object.keys(b).forEach(function (k) { if (S.settings[k] !== b[k]) { log('setting_changed', k, S.settings[k] + ' → ' + b[k]); S.settings[k] = b[k]; } }); save(); syncHealth(); return { settings: S.settings }; }
      if (is('POST /api/admin/notices')) { S.notices.unshift({ id: S.nextId++, title: b.title, body: b.body || '', level: b.level, active: true, endsAt: b.endsAt, createdAt: Date.now() }); log('notice_created', b.title); syncHealth(); return { ok: true }; }
      if ((m = /^\/api\/admin\/notices\/(\d+)$/.exec(p))) { if (method === 'DELETE') S.notices = S.notices.filter(function (x) { return x.id !== Number(m[1]); }); else S.notices.forEach(function (x) { if (x.id === Number(m[1])) x.active = b.active; }); log(method === 'DELETE' ? 'notice_deleted' : b.active ? 'notice_shown' : 'notice_hidden', '#' + m[1]); syncHealth(); return { ok: true }; }
      if ((m = /^\/api\/admin\/jobs\/(\w+)$/.exec(p))) { S.jobs = S.jobs.filter(function (x) { return x.id !== m[1]; }); log('job_deleted', m[1]); return { ok: true }; }
      if (is('GET /api/admin/suspicious')) return { tracks: [] };
      if (is('GET /api/admin/reports')) return { reports: S.reports.map(function (r) { var x = S.tracks.filter(function (y) { return y.id === r.trackId; })[0] || { title: '(삭제된 곡)', artist: '', status: 'removed' }; return Object.assign({}, r, { title: x.title, artist: x.artist, trackStatus: x.status }); }) };
      if (is('GET /api/admin/usage')) {
        var series = []; for (var i = 29; i >= 0; i--) series.push({ day: new Date(now - i * D).toISOString().slice(0, 10), streamBytes: Math.round(40e6 * (1 + Math.sin(i / 3)) + 2e7), downloadBytes: 9e6, streamRequests: 12, uploadBytes: 8e6 });
        return { series: series, usage: { month: new Date(now).toISOString().slice(0, 7), pricesSet: true, estimate: { total: 41200, fixed: 33000, transfer: 2400, storage: 600, separation: 3700, assistant: 1500 }, budget: { monthlyKrw: 100000, usedPct: 41.2, exceeded: false },
          totals: { streamBytes: 1.9e9, streamRequests: 360, downloadBytes: 2.7e8, uploadBytes: 2.4e8, mailsSent: 9, separationsDone: 7, separationsFailed: 1, separationMinutes: 32, newUsers: S.users.length, assistantCalls: 18, assistantInTokens: 41000, assistantOutTokens: 6200, assistantCacheReadTokens: 22000 },
          now: { users: S.users.length, files: 3, filesBytes: 148e6, tracks: S.tracks.length, tracksBytes: 9.6e6 } } };
      }
      if ((m = /^\/api\/admin\/inquiries\/(\d+)(\/reply)?$/.exec(p))) {
        var iq = S.inquiries.filter(function (x) { return x.id === Number(m[1]); })[0] || fail(404, 'not_found', '찾을 수 없어요.');
        if (m[2]) { if (!iq.userId) fail(503, 'mail_unavailable', '미리보기에서는 메일을 보내지 않아요. 회원이 보낸 문의에는 답장을 남길 수 있어요.'); iq.reply = b.text; iq.repliedAt = Date.now(); iq.status = 'done'; log('inquiry_replied', '#' + iq.id, iq.email); return { ok: true, mailed: false }; }
        if (method === 'DELETE') { S.inquiries.splice(S.inquiries.indexOf(iq), 1); log('inquiry_deleted', '#' + iq.id); return { ok: true }; }
        if (b.status && b.status !== iq.status) { iq.status = b.status; log('inquiry_status', '#' + iq.id, b.status); } if (b.note !== undefined) iq.note = b.note; save(); return { ok: true };
      }
      if ((m = /^\/api\/admin\/tracks\/([0-9a-f]+)$/.exec(p))) {
        t = track(m[1]);
        if (b.featured !== undefined) { t.featured = b.featured; log(b.featured ? 'track_featured' : 'track_unfeatured', t.title); return { ok: true }; }
        t.status = b.status; t.hideReason = b.status === 'hidden' ? b.reason || '' : ''; if (b.status !== 'published') t.featured = false; S.reports.forEach(function (x) { if (x.trackId === t.id) x.status = 'done'; }); log('track_' + b.status, t.title, b.reason); return { ok: true, notified: false };
      }
      if ((m = /^\/api\/admin\/users\/(\d+)(?:\/(logout|mail))?$/.exec(p))) {
        u = S.users.filter(function (x) { return x.id === Number(m[1]); })[0] || fail(404, 'not_found', '찾을 수 없어요.');
        if (m[2] === 'mail') fail(503, 'mail_unavailable', '미리보기에서는 메일을 보내지 않아요.');
        if (m[2] === 'logout') { log('member_signed_out', u.email); return { ok: true }; }
        if (method === 'GET') { log('member_viewed', u.email); return { user: Object.assign({ note: '', jobsPerDay: null, defaultJobsPerDay: S.settings.maxJobsPerDay, sessions: u.blocked ? 0 : 1, blockReason: '', blockedAt: null }, u), tracks: ut(u.id).map(ad), jobs: uj(u.id), inquiries: S.inquiries.filter(function (x) { return x.email === u.email; }), activity: [] }; }
        if (u === self || (u.role === 'admin' && (method === 'DELETE' || 'blocked' in b))) { if (method === 'DELETE' || 'blocked' in b || 'role' in b) fail(400, 'protected', '이 관리자 계정에는 할 수 없어요.'); }
        if (method === 'DELETE') { if (String(b.confirmEmail).trim().toLowerCase() !== u.email) fail(400, 'bad_request', '확인용 이메일이 회원 이메일과 달라요.'); S.users.splice(S.users.indexOf(u), 1); S.tracks = S.tracks.filter(function (x) { return x.userId !== u.id; }); S.jobs = S.jobs.filter(function (x) { return x.userId !== u.id; }); log('member_deleted', u.email, b.reason); return { ok: true }; }
        if ('blocked' in b) { u.blocked = b.blocked; u.blockReason = b.reason || ''; u.blockedAt = b.blocked ? Date.now() : null; log(b.blocked ? 'member_blocked' : 'member_unblocked', u.email, b.reason); }
        if ('role' in b) { u.role = b.role; log(b.role === 'admin' ? 'admin_granted' : 'admin_revoked', u.email); }
        if ('note' in b) { u.note = b.note; log('member_note', u.email); } if ('jobsPerDay' in b) { u.jobsPerDay = b.jobsPerDay; log('member_quota', u.email, b.jobsPerDay == null ? '기본값' : b.jobsPerDay + '회/일'); }
        save(); return { ok: true };
      }
    }
    fail(501, 'preview_only', '미리보기에서는 쓸 수 없는 기능이에요. 서버를 연결하면 동작해요.');
  }

  window.MDPreview = {
    health: { ok: true, preview: true, version: 'preview', auth: true, mail: { available: false }, requireVerifiedEmail: false, assistant: { available: false }, separation: { available: false, engine: 'preview', note: '미리보기에서는 쓸 수 없어요' }, limits: { maxUploadMB: 200, maxDurationSec: 900, maxJobsPerDay: 10, retentionHours: 24, maxTrackMB: 60 } },
    api: function (method, path, opts) { return new Promise(function (res, rej) { setTimeout(function () { try { res(JSON.parse(JSON.stringify(handle(method, path, opts || {})))); } catch (e) { rej(e); } }, 120); }); },
    trackUrl: trackUrl,
    decorate: function () {
      var main = document.querySelector('main.page');
      if (main && !document.getElementById('previewBanner')) {
        var d = document.createElement('div'); d.className = 'notice warn preview-banner'; d.id = 'previewBanner';
        var adm = (me() || {}).role === 'admin', qs = /[?&]preview=1/.test(location.search) ? '?preview=1' : '';
        d.innerHTML = '<b>미리보기 · 예시 데이터</b> 실제 회원가입이 아니고, 입력한 내용은 이 브라우저에만 남아요. 실제 사이트에는 아래 전환 버튼이 없어요.<div class="preview-switch"><button type="button" class="btn btn-ghost btn-sm" data-as="user" aria-pressed="' + (!!me() && !adm) + '">회원으로 보기</button><button type="button" class="btn btn-ghost btn-sm" data-as="admin" aria-pressed="' + adm + '">관리자로 보기</button><button type="button" class="btn btn-ghost btn-sm" data-as="">처음 상태로</button></div>';
        d.addEventListener('click', function (e) {
          var as = e.target.getAttribute('data-as'); if (as === null) return;
          if (!as) { try { localStorage.removeItem(KEY); } catch (x) { /* ignore */ } S = seed(); location.href = 'signup.html' + qs; return; }
          // as a member: the account made here, or the sample member; as an admin: the sample operator
          var u = S.users.filter(function (x) { return !x.blocked && (as === 'admin' ? x.role === 'admin' : x.own && x.role === 'user'); })[0] || S.users.filter(function (x) { return !x.blocked && x.role === as; })[0];
          if (!u) return; S.me = u.id; save(); location.href = (as === 'admin' ? 'admin.html' : 'account.html') + qs;
        });
        main.insertBefore(d, main.firstChild);
      }
      document.querySelectorAll('input[type=password]').forEach(function (i) {
        i.value = SAMPLE_PW; i.readOnly = true; i.setAttribute('autocomplete', 'off');
        if (!i.parentNode.querySelector('.preview-pw')) i.insertAdjacentHTML('afterend', '<p class="field-hint preview-pw">미리보기용 값이에요. 실제 비밀번호는 입력받지 않아요.</p>');
      });
      var em = document.getElementById('email');
      if (em && !em.value && /login\.html/.test(location.pathname)) { var own = S.users.filter(function (x) { return x.own; })[0]; em.value = /next=admin/.test(location.search) ? 'admin@example.com' : own ? own.email : 'member1@example.com'; }
    }
  };
  syncHealth();
})();
