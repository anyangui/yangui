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

  // Renders the account area of the top nav. With a server: real login state. Without one, the
  // page's own (clearly labelled) demo nav stays as it is.
  MD.mountNav = async function (opts) {
    opts = opts || {};
    var slot = document.getElementById('navAuthSlot');
    var health = await MD.health();
    if (health && health.notices) showNotices(health.notices);
    if (!slot) return { health: health, user: health ? await MD.me() : null };
    try { localStorage.removeItem('mixdeck_accounts_v1'); localStorage.removeItem('mixdeck_session_v1'); } catch (e) { /* old demo login kept a plain password here */ }
    var user = health ? await MD.me() : null;
    slot.innerHTML = '';
    var add = function (tag, cls, text, attrs) {
      var el = document.createElement(tag);
      if (cls) el.className = cls;
      el.textContent = text;
      Object.keys(attrs || {}).forEach(function (k) { el.setAttribute(k, attrs[k]); });
      slot.appendChild(el);
      return el;
    };
    if (health && health.preview) add('span', 'nav-preview', '미리보기');
    if (user) {
      add('span', 'nav-user', (user.name || user.email) + '님');
      add('a', 'nav-btn', '내 계정', { href: 'account.html' });
      if (user.role === 'admin') add('a', 'nav-btn nav-btn-admin', '관리자', { href: 'admin.html' });
      var out = add('button', 'nav-btn nav-btn-logout', '로그아웃', { type: 'button' });
      out.addEventListener('click', async function () {
        try { await MD.api('POST', '/api/auth/logout'); } catch (e) { /* ignore */ }
        location.href = opts.afterLogout || 'index.html';
      });
    } else if (health) {
      // after logging in from the landing page go to the account page; from anywhere else, come back
      var here = location.pathname.split('/').pop();
      var next = !here || here === 'index.html' ? '' : '?next=' + encodeURIComponent(here + location.search);
      add('a', 'nav-btn', '로그인', { href: 'login.html' + next });
      add('a', 'nav-btn nav-btn-signup', '회원가입', { href: 'signup.html' + next });
    }
    // the text links are hidden on phones, so the chart needs its own button there (CSS hides it on wide screens)
    add('a', 'nav-btn nav-btn-chart', '차트', { href: 'chart.html' });
    if (opts.studioButton !== false) add('a', 'nav-btn primary', '스튜디오 열기', { href: 'studio.html' });
    return { health: health, user: user };
  };

  function showNotices(list) {
    var seen = []; try { seen = JSON.parse(localStorage.getItem('mixdeck_notices_seen') || '[]'); } catch (e) { /* ignore */ }
    list = list.filter(function (n) { return seen.indexOf(n.id) < 0; });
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
