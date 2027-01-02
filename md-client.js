/* Shared browser client for the MixDeck server API (same-origin only).
   Pages work without a server (static preview): MD.health() then resolves to null and
   every account feature says "server not connected". Only where wantsPreview() allows it, a clearly
   labelled sample-data mode (md-preview.js) stands in so the screens can be tried. */
(function () {
  var MD = (window.MD = {});
  var healthPromise = null;

  MD.health = function () {
    if (healthPromise) return healthPromise;
    healthPromise = (async function () { return (await serverHealth()) || (wantsPreview() ? loadPreview() : null); })();
    return healthPromise;
  };
  // Where sample-data preview may stand in for a missing server: a page opened from disk, the Claude artifact viewer, or
  // an explicit ?preview=1. Never by itself on a real site, so an outage can't turn into a fake signup form.
  function wantsPreview() {
    try { if (/[?&]preview=1(&|$)/.test(location.search)) { sessionStorage.setItem('mixdeck_preview', '1'); return true; } if (sessionStorage.getItem('mixdeck_preview') === '1') return true; } catch (e) { /* storage blocked */ }
    if (window.MD_PREVIEW || location.protocol === 'file:' || window.claude) return true;
    var hosts = [location.hostname]; try { hosts = hosts.concat([].map.call(location.ancestorOrigins || [], function (o) { return new URL(o).hostname; })); } catch (e) { /* ignore */ }
    return hosts.some(function (h) { return /(^|\.)(claude\.ai|claude\.site|claudeusercontent\.com)$/.test(h); });
  }
  function loadPreview() {
    if (window.MDPreview) { MD.preview = window.MDPreview; MD.preview.decorate(); return MD.preview.health; } // bundled copy
    return new Promise(function (resolve) {
      var s = document.createElement('script'); s.src = 'md-preview.js';
      s.onload = function () { MD.preview = window.MDPreview || null; if (MD.preview) MD.preview.decorate(); resolve(MD.preview ? MD.preview.health : null); };
      s.onerror = function () { resolve(null); };
      document.head.appendChild(s);
    });
  }
  function serverHealth() {
    return (async function () {
      if (!/^https?:$/.test(location.protocol)) return null;
      try {
        var ctl = new AbortController();
        var t = setTimeout(function () { ctl.abort(); }, 2500);
        var r = await fetch('/api/health', { signal: ctl.signal, credentials: 'same-origin' });
        clearTimeout(t);
        if (!r.ok) return null;
        var j = await r.json();
        return j && j.ok ? j : null;
      } catch (e) { return null; }
    })();
  }

  MD.api = async function (method, path, opts) {
    opts = opts || {};
    await MD.health();
    if (MD.preview) return MD.preview.api(method, path, opts);
    var headers = Object.assign({ 'X-MixDeck': '1' }, opts.headers || {});
    var body = opts.body;
    if (opts.json !== undefined) { headers['Content-Type'] = 'application/json'; body = JSON.stringify(opts.json); }
    var res = await fetch(path, { method: method, headers: headers, body: body, credentials: 'same-origin' });
    var data = null;
    try { data = await res.json(); } catch (e) { /* non-JSON */ }
    if (!res.ok) {
      var err = new Error((data && data.message) || '요청에 실패했어요.');
      err.status = res.status; err.code = data && data.error;
      throw err;
    }
    return data || {};
  };

  MD.me = async function () {
    try { return (await MD.api('GET', '/api/me')).user; } catch (e) { return null; }
  };

  MD.toast = function (msg) {
    var root = document.getElementById('toast-root');
    if (!root) { root = document.createElement('div'); root.id = 'toast-root'; document.body.appendChild(root); }
    var el = document.createElement('div');
    el.className = 'toast'; el.textContent = msg; root.appendChild(el);
    requestAnimationFrame(function () { el.classList.add('show'); });
    setTimeout(function () { el.classList.remove('show'); setTimeout(function () { el.remove(); }, 250); }, 2800);
  };

  MD.fmtBytes = function (n) {
    if (n < 1024) return n + ' B';
    if (n < 1048576) return (n / 1024).toFixed(0) + ' KB';
    if (n < 1073741824) return (n / 1048576).toFixed(1) + ' MB';
    return (n / 1073741824).toFixed(2) + ' GB';
  };
  MD.fmtDate = function (ms) {
    if (!ms) return '—';
    var d = new Date(ms), p = function (n) { return String(n).padStart(2, '0'); };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  };
  MD.timeLeft = function (ms) {
    var left = ms - Date.now();
    if (left <= 0) return '곧 삭제';
    var h = Math.floor(left / 3600000), m = Math.floor((left % 3600000) / 60000);
    return h > 0 ? h + '시간 ' + m + '분 남음' : m + '분 남음';
  };
  MD.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  // The same menu on every page. Order: what people do here first, explanations last.
  function navLinks(user) {
    var home = document.getElementById('how') ? '' : 'index.html';
    var l = [['chart.html', '차트'], ['publish.html', '곡 올리기'], ['abtest.html', '비교 청취']];
    if (!user) l.push([home + '#how', '이용 방법'], [home + '#pricing', '요금']);
    l.push(['contact.html', '문의하기']);
    return l;
  }
  // Renders the links, the account area and (on narrow screens) the menu button of the top nav.
  MD.mountNav = async function (opts) {
    opts = opts || {};
    var slot = document.getElementById('navAuthSlot'), links = document.querySelector('.site-nav-links');
    var here = location.pathname.split('/').pop();
    var make = function (parent, tag, cls, text, attrs) {
      var el = document.createElement(tag);
      if (cls) el.className = cls;
      el.textContent = text;
      Object.keys(attrs || {}).forEach(function (k) { el.setAttribute(k, attrs[k]); });
      if (attrs && attrs.href === here) el.setAttribute('aria-current', 'page');
      parent.appendChild(el);
      return el;
    };
    var drawLinks = function (user) { if (!links) return; links.innerHTML = ''; navLinks(user).forEach(function (l) { make(links, 'a', '', l[1], { href: l[0] }); }); };
    drawLinks(null);
    var health = await MD.health();
    if (health && health.notices) showNotices(health.notices);
    if (!slot) return { health: health, user: health ? await MD.me() : null };
    try { localStorage.removeItem('mixdeck_accounts_v1'); localStorage.removeItem('mixdeck_session_v1'); } catch (e) { /* old demo login kept a plain password here */ }
    var user = health ? await MD.me() : null;
    if (user) drawLinks(user);
    slot.innerHTML = '';
    var add = function (tag, cls, text, attrs) { return make(slot, tag, cls, text, attrs); };
    var logout = async function () {
      try { await MD.api('POST', '/api/auth/logout'); } catch (e) { /* ignore */ }
      location.href = opts.afterLogout || 'index.html';
    };
    // after logging in from the landing page go to the account page; from anywhere else, come back
    var auth = /^(login|signup|forgot|reset|verify)\.html$/.test(here);
    var next = !here || here === 'index.html' || auth ? '' : '?next=' + encodeURIComponent(here + location.search);
    // members get their own page, admins get the console; neither sees a link to the other's
    var mine = !user ? null : user.role === 'admin' ? ['admin.html', '관리자 페이지'] : ['account.html', '내 계정'];
    if (health && health.preview) add('span', 'nav-preview', '미리보기');
    if (user) {
      add('span', 'nav-user', (user.name || user.email) + '님');
      add('a', 'nav-btn', mine[1], { href: mine[0] });
      add('button', 'nav-btn nav-btn-logout', '로그아웃', { type: 'button' }).addEventListener('click', logout);
    } else if (health) {
      add('a', 'nav-btn', '로그인', { href: 'login.html' + next });
      add('a', 'nav-btn nav-btn-signup', '회원가입', { href: 'signup.html' + next });
    }
    var mb = add('button', 'nav-btn nav-btn-menu', '메뉴', { type: 'button', 'aria-expanded': 'false', 'aria-controls': 'navMenu' });
    if (opts.studioButton !== false) add('a', 'nav-btn primary', '스튜디오 열기', { href: 'studio.html' });
    var menu = document.createElement('div'); menu.id = 'navMenu'; menu.className = 'nav-menu'; menu.hidden = true;
    make(menu, 'a', '', '스튜디오 (믹싱·마스터링)', { href: 'studio.html' });
    navLinks(user).forEach(function (l) { make(menu, 'a', '', l[1], { href: l[0] }); });
    if (user) { make(menu, 'a', '', mine[1], { href: mine[0] }); make(menu, 'button', '', '로그아웃', { type: 'button' }).addEventListener('click', logout); }
    else if (health) { make(menu, 'a', '', '로그인', { href: 'login.html' + next }); make(menu, 'a', '', '회원가입', { href: 'signup.html' + next }); }
    slot.appendChild(menu);
    var toggle = function (open) { menu.hidden = !open; mb.setAttribute('aria-expanded', String(open)); };
    mb.addEventListener('click', function (e) { e.stopPropagation(); toggle(menu.hidden); });
    document.addEventListener('click', function (e) { if (!menu.hidden && (!menu.contains(e.target) || e.target.closest('a'))) toggle(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { toggle(false); mb.focus(); } });
    return { health: health, user: user };
  };

  // Where a chart song is played from (the preview has no server, so it hands out a local sound instead).
  MD.trackUrl = async function (id) { await MD.health(); return MD.preview ? MD.preview.trackUrl(id) : '/api/tracks/' + id + '/stream'; };

  // ---- a small synthesized song, so mixing and mastering can be tried without a file ----
  function demoParts(sec, sr, seed) {
    var n = Math.floor(sec * sr), out = { Vocals: new Float32Array(n), Drums: new Float32Array(n), Bass: new Float32Array(n), Synth: new Float32Array(n) };
    var beat = 60 / (96 + (seed % 5) * 6), root = 110 * Math.pow(2, (seed % 7) / 12), T = Math.PI * 2, rnd = 12345 + seed;
    var noise = function () { rnd = (rnd * 1103515245 + 12345) & 0x7fffffff; return rnd / 0x3fffffff - 1; };
    var chords = [[0, 3, 7], [-4, 0, 3], [3, 7, 10], [-2, 2, 5]], tune = [12, 15, 14, 10, 12, 7, 10, 8, 12, 15, 17, 19, 15, 14, 12, 10];
    var hz = function (semi) { return root * Math.pow(2, semi / 12); }, last = 0, phV = 0, phB = 0;
    for (var i = 0; i < n; i++) {
      var t = i / sr, b = t / beat, bar = Math.floor(b / 4) % 4, c = chords[bar], pos = b % 1, step = Math.floor(b * 2) % 2, edge = Math.min(1, t * 20, (sec - t) * 4);
      var kick = b % 2 < 1 ? Math.sin(T * (48 * pos * beat + 9 * (1 - Math.exp(-pos * beat * 30)))) * Math.exp(-pos * beat * 9) : 0;
      var nz = noise(), hp = nz - last; last = nz;
      var snare = b % 2 >= 1 ? (nz * 0.5 + Math.sin(T * 190 * pos * beat) * 0.5) * Math.exp(-pos * beat * 16) : 0;
      out.Drums[i] = (kick * 0.75 + snare * 0.42 + hp * 0.12 * Math.exp(-((b * 2) % 1) * beat * 30)) * edge;
      phB += hz(c[0] - 12) / sr; var eb = Math.exp(-((b * 2) % 1) * 1.6);
      out.Bass[i] = (Math.sin(T * phB) + 0.35 * Math.sin(T * 2 * phB) + 0.15 * Math.sin(T * 3 * phB)) * 0.34 * eb * (step ? 0.8 : 1) * edge;
      var pad = 0; for (var k = 0; k < 3; k++) { var f = hz(c[k] + 12); pad += Math.sin(T * f * t) + 0.3 * Math.sin(T * 2.003 * f * t) + 0.15 * Math.sin(T * 3.01 * f * t); }
      out.Synth[i] = pad * 0.075 * (0.75 + 0.25 * Math.sin(T * t / (beat * 8))) * edge;
      var ni = Math.floor(b) % tune.length, env = Math.min(1, pos * 12) * Math.min(1, (1 - pos) * 6);
      phV += hz(tune[ni] + 12) * (1 + 0.006 * Math.sin(T * 5.3 * t)) / sr;
      out.Vocals[i] = (Math.sin(T * phV) + 0.55 * Math.sin(T * 2 * phV) + 0.4 * Math.sin(T * 3 * phV) + 0.15 * Math.sin(T * 5 * phV) + nz * 0.04) * 0.15 * env * edge;
    }
    return out;
  }
  function wavBlob(x, sr) {
    var buf = new ArrayBuffer(44 + x.length * 2), v = new DataView(buf), str = function (o, t) { for (var i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); };
    str(0, 'RIFF'); v.setUint32(4, 36 + x.length * 2, true); str(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, x.length * 2, true);
    for (var i = 0; i < x.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 32767, true);
    return new Blob([buf], { type: 'audio/wav' });
  }
  MD.demoStems = function () { var p = demoParts(20, 44100, 0); return Object.keys(p).map(function (k) { return new File([wavBlob(p[k], 44100)], '예시 ' + k + '.wav', { type: 'audio/wav' }); }); };
  MD.demoSong = function (sec, seed) { var p = demoParts(sec, 22050, seed), x = new Float32Array(p.Bass.length); Object.keys(p).forEach(function (k) { for (var i = 0; i < x.length; i++) x[i] += p[k][i] * 0.7; }); return wavBlob(x, 22050); };

  function showNotices(list) {
    var seen = []; try { seen = JSON.parse(localStorage.getItem('mixdeck_notices_seen') || '[]'); } catch (e) { /* ignore */ }
    var studio = !!document.getElementById('root'); // over the mixer only what matters right now
    list = list.filter(function (n) { return seen.indexOf(n.id) < 0 && (!studio || n.level === 'warn'); });
    if (!list.length || document.querySelector('.site-notices') || document.getElementById('tabs')) return; // not over the admin console
    var box = document.createElement('div'); box.className = 'site-notices'; box.setAttribute('role', 'region'); box.setAttribute('aria-label', '공지');
    list.forEach(function (n) {
      var d = document.createElement('div'); if (n.level === 'warn') d.className = 'warn';
      var b = document.createElement('b'); b.textContent = n.title; d.appendChild(b);
      if (n.body) { var p = document.createElement('p'); p.textContent = n.body; d.appendChild(p); }
      var x = document.createElement('button'); x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', '공지 닫기');
      x.addEventListener('click', function () { d.remove(); seen.push(n.id); try { localStorage.setItem('mixdeck_notices_seen', JSON.stringify(seen.slice(-50))); } catch (e) { /* ignore */ } });
      d.appendChild(x); box.appendChild(d);
    });
    document.body.appendChild(box);
  }

  // Shows the standard "no server" notice inside an element and returns true when it did.
  MD.noServerNotice = function (el) {
    el.innerHTML = '<div class="notice warn"><b>서버에 연결되어 있지 않아요.</b> 지금 보고 계신 건 정적 미리보기 화면이에요(파일로 열었거나 서버 없이 올린 페이지). 계정, 내 파일, 문의, 스템 분리는 MixDeck 서버를 통해 접속했을 때만 쓸 수 있어요. 스튜디오의 믹싱·마스터링은 서버 없이도 동작합니다.</div>';
    return true;
  };
})();
