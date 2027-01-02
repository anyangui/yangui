/* Preview mode: lets the signup -> login -> account -> admin screens be tried where no MixDeck server exists (the
   shared preview page, a file opened from disk, or any static copy opened with ?preview=1). md-client.js loads this only
   then; a real server never uses it. Everything here is sample data kept in this browser. Passwords are never read or
   stored: the password boxes are filled with a fixed sample value and locked. */
(function () {
  var KEY = 'mixdeck_preview_v1', H = 3600000, D = 24 * H, SAMPLE_PW = 'preview-only';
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
        { id: 1, email: 'member1@example.com', name: '예시 회원 1', category: 'bug', message: '(예시 문의) 스템 분리가 중간에 멈췄어요.', status: 'new', createdAt: now - 3 * H },
        { id: 2, email: 'visitor@example.com', name: '', category: 'business', message: '(예시 문의) 제휴 문의드립니다.', status: 'read', createdAt: now - 2 * D }
      ],
      tracks: [
        { id: 'a1a1a1a1a1a1a1a1a1a1', userId: 2, title: '예시 곡 A', artist: '예시 회원 1', genre: 'ballad', country: 'KR', mood: '', vocal: 'ai', lyrics: 'human', composition: 'ai', tool: 'Suno', duration: 184, createdAt: now - 2 * D, plays: 24, likes: 5, liked: false, status: 'published' },
        { id: 'b2b2b2b2b2b2b2b2b2b2', userId: 3, title: '예시 곡 B', artist: '예시 회원 2', genre: 'edm', country: 'US', mood: '', vocal: 'ai', lyrics: 'ai', composition: 'ai', tool: '', duration: 142, createdAt: now - 9 * D, plays: 11, likes: 2, liked: false, status: 'published' }
      ],
      reports: [{ id: 1, trackId: 'b2b2b2b2b2b2b2b2b2b2', reason: 'copyright', message: '(예시 신고) 제 곡과 비슷해요.', status: 'new', createdAt: now - 6 * H }]
    };
  }
  var S;
  try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { S = null; }
  if (!S || !Array.isArray(S.users)) S = seed();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* in-memory only */ } }
  function fail(status, code, msg) { var e = new Error(msg); e.status = status; e.code = code; throw e; }
  function me() { return S.users.filter(function (u) { return u.id === S.me; })[0] || null; }
  function need() { return me() || fail(401, 'login_required', '로그인이 필요해요.'); }
  function admin() { var u = need(); if (u.role !== 'admin') fail(403, 'forbidden', '권한이 없어요.'); return u; }
  function track(id) { return S.tracks.filter(function (t) { return t.id === id && t.status !== 'removed'; })[0] || fail(404, 'not_found', '찾을 수 없어요.'); }
  function dto(t) { var u = me(), mine = !!u && u.id === t.userId; return Object.assign({}, t, { mine: mine, score: t.plays + 3 * t.likes }); }

  function handle(method, path, o) {
    var url = new URL(path, 'http://x'), p = url.pathname, b = o.json || {}, m, u, t;
    var is = function (k) { return method + ' ' + p === k; };
    if (is('GET /api/me')) return { user: me() };
    if (is('POST /api/auth/signup')) {
      var email = String(b.email || '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) fail(400, 'bad_email', '이메일 형식을 확인해주세요.');
      if (S.users.some(function (x) { return x.email === email; })) fail(409, 'email_taken', '이미 가입된 이메일이에요.');
      // the person trying the preview is its owner, so their first account may open the admin page too
      u = { id: S.nextId++, email: email, name: String(b.name || '').trim().slice(0, 60), role: S.users.some(function (x) { return x.own; }) ? 'user' : 'admin', own: true, createdAt: Date.now(), lastLoginAt: Date.now(), emailVerified: false, blocked: false };
      S.users.unshift(u); S.me = u.id; save(); return { user: u };
    }
    if (is('POST /api/auth/login')) {
      u = S.users.filter(function (x) { return x.email === String(b.email || '').trim().toLowerCase(); })[0];
      if (!u) fail(401, 'bad_credentials', '미리보기에 없는 이메일이에요. 먼저 가입하거나 admin@example.com으로 들어가 보세요.');
      if (u.blocked) fail(403, 'account_blocked', '이용이 정지된 계정이에요. 문의하기로 연락해주세요.');
      u.lastLoginAt = Date.now(); S.me = u.id; save(); return { user: u };
    }
    if (is('POST /api/auth/logout')) { S.me = null; save(); return { ok: true }; }
    if (is('PATCH /api/me')) { u = need(); u.name = String(b.name || '').trim().slice(0, 60); save(); return { user: u }; }
    if (is('DELETE /api/me')) { u = need(); S.users = S.users.filter(function (x) { return x !== u; }); S.tracks = S.tracks.filter(function (x) { return x.userId !== u.id; }); S.me = null; save(); return { ok: true }; }
    if (is('GET /api/jobs')) { need(); return { jobs: [] }; }
    if (is('GET /api/files')) { need(); return { files: [] }; }
    if (is('GET /api/audit')) { need(); return { entries: [] }; }
    if (is('POST /api/inquiries')) { S.inquiries.unshift({ id: S.nextId++, email: b.email, name: b.name || '', category: b.category || 'general', message: String(b.message || ''), status: 'new', createdAt: Date.now() }); save(); return { ok: true }; }

    if (is('GET /api/tracks')) {
      var q = url.searchParams, sort = q.get('sort'), list = S.tracks.filter(function (x) {
        return x.status === 'published' && !S.users.some(function (y) { return y.id === x.userId && y.blocked; }) && (!q.get('genre') || x.genre === q.get('genre')) && (!q.get('country') || x.country === q.get('country')) &&
          (!q.get('q') || (x.title + ' ' + x.artist).toLowerCase().indexOf(q.get('q').toLowerCase()) >= 0) && (sort !== 'discover' || Date.now() - x.createdAt < 3 * D);
      }).map(dto);
      list.sort(function (a, c) { return sort === 'new' ? c.createdAt - a.createdAt : sort === 'discover' ? a.plays - c.plays : c.score - a.score; });
      return { tracks: list };
    }
    if (is('GET /api/me/tracks')) { u = need(); return { tracks: S.tracks.filter(function (x) { return x.userId === u.id && x.status !== 'removed'; }).map(dto) }; }
    if (is('POST /api/tracks')) {
      u = need(); var meta = JSON.parse(decodeURIComponent((o.headers || {})['X-Meta'] || '%7B%7D'));
      t = { id: (Date.now().toString(16) + '00000000000000000000').slice(0, 20), userId: u.id, title: meta.title, artist: meta.artist, genre: meta.genre, country: meta.country || '', mood: meta.mood || '', vocal: meta.vocal, lyrics: meta.lyrics, composition: meta.composition, tool: meta.tool || '', duration: 0, createdAt: Date.now(), plays: 0, likes: 0, liked: false, status: 'published' };
      S.tracks.unshift(t); save(); return { track: dto(t) };
    }
    if ((m = /^\/api\/tracks\/([0-9a-f]+)(?:\/([a-z-]+))?$/.exec(p))) {
      t = track(m[1]);
      if (!m[2] && method === 'GET') return { track: dto(t) };
      if (!m[2] && method === 'DELETE') { S.tracks.splice(S.tracks.indexOf(t), 1); save(); return { ok: true }; }
      if (m[2] === 'like') { need(); var on = method === 'POST'; if (on !== t.liked) { t.liked = on; t.likes += on ? 1 : -1; save(); } return { ok: true }; }
      if (m[2] === 'report') { S.reports.unshift({ id: S.nextId++, trackId: t.id, reason: b.reason, message: b.message || '', status: 'new', createdAt: Date.now() }); save(); return { ok: true }; }
    }

    if (p.indexOf('/api/admin/') === 0) {
      var self = admin(), newInq = S.inquiries.filter(function (x) { return x.status === 'new'; }).length;
      if (is('GET /api/admin/stats')) return { users: S.users.length, files: 3, storageBytes: 148e6, jobs: [{ status: 'done', n: 7 }, { status: 'failed', n: 1 }], newInquiries: newInq, tracks: S.tracks.length, newReports: S.reports.filter(function (x) { return x.status === 'new'; }).length };
      if (is('GET /api/admin/users')) return { users: S.users };
      if (is('GET /api/admin/inquiries')) return { inquiries: S.inquiries };
      if (is('GET /api/admin/jobs')) return { jobs: [{ id: 'j1', email: 'member1@example.com', status: 'done', engine: 'demucs-htdemucs', retention: 'once', createdAt: now - 4 * H }, { id: 'j2', email: 'member2@example.com', status: 'failed', engine: 'demucs-htdemucs', retention: '24h', error: '(예시) 오디오를 읽을 수 없어요.', createdAt: now - D }] };
      if (is('GET /api/admin/suspicious')) return { tracks: [] };
      if (is('GET /api/admin/reports')) return { reports: S.reports.map(function (r) { var x = S.tracks.filter(function (y) { return y.id === r.trackId; })[0] || { title: '(삭제된 곡)', artist: '', status: 'removed' }; return Object.assign({}, r, { title: x.title, artist: x.artist, trackStatus: x.status }); }) };
      if (is('GET /api/admin/usage')) {
        var series = []; for (var i = 29; i >= 0; i--) series.push({ day: new Date(now - i * D).toISOString().slice(0, 10), streamBytes: Math.round(40e6 * (1 + Math.sin(i / 3)) + 2e7), downloadBytes: 9e6, streamRequests: 12, uploadBytes: 8e6 });
        return { series: series, usage: { month: new Date(now).toISOString().slice(0, 7), pricesSet: true, estimate: { total: 41200, fixed: 33000, transfer: 2400, storage: 600, separation: 3700, assistant: 1500 }, budget: { monthlyKrw: 100000, usedPct: 41.2, exceeded: false },
          totals: { streamBytes: 1.9e9, streamRequests: 360, downloadBytes: 2.7e8, uploadBytes: 2.4e8, mailsSent: 9, separationsDone: 7, separationsFailed: 1, separationMinutes: 32, newUsers: S.users.length, assistantCalls: 18, assistantInTokens: 41000, assistantOutTokens: 6200, assistantCacheReadTokens: 22000 },
          now: { users: S.users.length, files: 3, filesBytes: 148e6, tracks: S.tracks.length, tracksBytes: 9.6e6 } } };
      }
      if ((m = /^\/api\/admin\/inquiries\/(\d+)$/.exec(p))) { S.inquiries.forEach(function (x) { if (x.id === Number(m[1])) x.status = b.status; }); save(); return { ok: true }; }
      if ((m = /^\/api\/admin\/tracks\/([0-9a-f]+)$/.exec(p))) { S.tracks.forEach(function (x) { if (x.id === m[1]) x.status = b.status; }); S.reports.forEach(function (x) { if (x.trackId === m[1]) x.status = 'done'; }); save(); return { ok: true }; }
      if ((m = /^\/api\/admin\/users\/(\d+)$/.exec(p))) {
        u = S.users.filter(function (x) { return x.id === Number(m[1]); })[0] || fail(404, 'not_found', '찾을 수 없어요.');
        if (u === self || u.role === 'admin') fail(400, 'protected', '관리자 계정은 정지할 수 없어요.');
        u.blocked = !!b.blocked; save(); return { ok: true };
      }
    }
    fail(501, 'preview_only', '미리보기에서는 쓸 수 없는 기능이에요. 서버를 연결하면 동작해요.');
  }

  window.MDPreview = {
    health: { ok: true, preview: true, version: 'preview', auth: true, mail: { available: false }, requireVerifiedEmail: false, assistant: { available: false }, separation: { available: false, engine: 'preview', note: '미리보기에서는 쓸 수 없어요' }, limits: { maxUploadMB: 200, maxDurationSec: 900, maxJobsPerDay: 10, retentionHours: 24, maxTrackMB: 60 } },
    api: function (method, path, opts) { return new Promise(function (res, rej) { setTimeout(function () { try { res(JSON.parse(JSON.stringify(handle(method, path, opts || {})))); } catch (e) { rej(e); } }, 120); }); },
    decorate: function () {
      var main = document.querySelector('main.page');
      if (main && !document.getElementById('previewBanner')) {
        var d = document.createElement('div'); d.className = 'notice warn preview-banner'; d.id = 'previewBanner';
        d.innerHTML = '<b>미리보기 · 예시 데이터</b> 서버 없이 화면과 흐름을 눌러보는 모드예요. 실제 회원가입이 아니고, 입력한 내용은 이 브라우저에만 남아요. <button type="button" class="btn btn-ghost btn-sm">처음 상태로</button>';
        d.querySelector('button').addEventListener('click', function () { try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ } S = seed(); location.href = 'signup.html' + (/[?&]preview=1/.test(location.search) ? '?preview=1' : ''); });
        main.insertBefore(d, main.firstChild);
      }
      document.querySelectorAll('input[type=password]').forEach(function (i) {
        i.value = SAMPLE_PW; i.readOnly = true; i.setAttribute('autocomplete', 'off');
        if (!i.parentNode.querySelector('.preview-pw')) i.insertAdjacentHTML('afterend', '<p class="field-hint preview-pw">미리보기용 값이에요. 실제 비밀번호는 입력받지 않아요.</p>');
      });
      var em = document.getElementById('email');
      if (em && !em.value && /login\.html/.test(location.pathname)) { var own = S.users.filter(function (x) { return x.own; })[0]; em.value = own ? own.email : 'admin@example.com'; }
    }
  };
})();
