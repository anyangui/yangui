/* Admin console. All data comes from /api/admin/* (or md-preview.js when there is no server). */
(async function () {
  var health = await MD.health(), nav = { health: health, user: health ? await MD.me() : null };
  var $ = function (id) { return document.getElementById(id); }, esc = MD.esc, panel = $('panel'), dlg = $('dlg'), tip = $('tip');
  if (!nav.health) { MD.noServerNotice($('box')); return; }
  if (!nav.user) { location.replace('login.html?next=admin.html'); return; }
  if (nav.user.role !== 'admin') { location.replace('account.html'); return; } // members have their own page
  $('who').textContent = nav.user.email;
  $('out').addEventListener('click', async function () { try { await MD.api('POST', '/api/auth/logout'); } catch (e) { /* ignore */ } location.href = 'index.html'; });
  $('app').hidden = false;

  var CAT = { general: '일반', bug: '오류', account: '계정', privacy: '개인정보', business: '제휴', copyright: '저작권·곡 신고' };
  var REASON = { copyright: '저작권 침해', impersonation: '목소리 도용', spam: '스팸', inappropriate: '부적절', other: '기타' };
  var TST = { published: ['공개', 'ok'], hidden: ['비공개', 'warn'], removed: ['삭제됨', 'bad'] };
  var JST = { queued: ['대기', 'warn'], running: ['처리 중', 'warn'], done: ['완료', 'ok'], failed: ['실패', 'bad'] };
  var IST = { new: '새 문의', read: '확인함', done: '처리 완료' };
  var PLAN = { paid_plan: '유료 요금제', human_made: '직접 제작', licensed: '권리자 허락' };
  var ORIGIN = { ai: 'AI', human: '사람', mixed: 'AI+사람' };
  var ACTION = {
    member_viewed: '회원 상세 열람', members_exported: '회원 목록 내려받기', member_blocked: '이용 정지', member_unblocked: '정지 해제', member_note: '회원 메모', member_quota: '분리 횟수 변경', member_signed_out: '강제 로그아웃', member_deleted: '회원 삭제',
    admin_granted: '관리자 지정', admin_revoked: '관리자 해제', verification_sent: '인증 메일 발송', reset_sent: '비밀번호 재설정 메일 발송', inquiry_status: '문의 상태 변경', inquiry_replied: '문의 답장', inquiry_deleted: '문의 삭제', job_deleted: '분리 작업 삭제',
    notice_created: '공지 등록', notice_shown: '공지 켜기', notice_hidden: '공지 끄기', notice_deleted: '공지 삭제', setting_changed: '설정 변경', track_published: '곡 공개', track_hidden: '곡 비공개', track_removed: '곡 삭제', track_featured: '곡 추천', track_unfeatured: '곡 추천 해제'
  };
  var USER_ACT = { track_published: '곡 올림', track_deleted: '곡 삭제', upload_received: '파일 업로드', password_reset: '비밀번호 재설정', account_blocked: '이용 정지됨', account_unblocked: '정지 해제됨', track_auto_hidden: '신고로 자동 비공개', track_removed_by_admin: '운영자가 곡 삭제', user_deleted: '파일 삭제', expired_deleted: '보관 만료 삭제', deleted_after_download: '다운로드 후 삭제', input_deleted_after_job: '원본 자동 삭제', deleted_by_admin: '운영자가 파일 삭제' };
  var SETTING = {
    signupOpen: ['회원가입 받기', '끄면 새 가입만 막혀요. 기존 회원은 그대로 로그인할 수 있어요.'], separationOpen: ['스템 분리', '끄면 새 분리 요청을 받지 않아요. 믹싱·마스터링은 계속 돼요.'],
    chartUploadOpen: ['차트에 새 곡 받기', '끄면 새 곡 등록만 막혀요. 올라온 곡은 계속 들을 수 있어요.'], assistantOpen: ['Claude AI 엔지니어', '끄면 스튜디오 채팅이 기본 모드로만 동작해요.'],
    maxJobsPerDay: ['회원당 하루 스템 분리 횟수', '회원 상세에서 사람마다 다르게 정할 수도 있어요.'], maxTrackUploadsPerDay: ['회원당 하루 곡 등록 수', ''], assistantPerDay: ['회원당 하루 AI 대화 수', '']
  };
  var st = { tab: 'overview', users: { q: '', filter: 'all', page: 0 }, tracks: { q: '', status: '', page: 0 }, inquiries: { q: '', status: 'new' }, log: { page: 0 } }, PAGE = 50, seq = 0;

  // ---- small builders ----
  function badge(t, c) { return '<span class="badge ' + (c || '') + '">' + esc(t) + '</span>'; }
  function btn(label, act, data, cls) { return '<button type="button" class="btn ' + (cls || 'btn-ghost') + ' btn-sm" data-act="' + act + '"' + Object.keys(data || {}).map(function (k) { return ' data-' + k + '="' + esc(data[k]) + '"'; }).join('') + '>' + label + '</button>'; }
  function table(heads, rows, empty) { return '<div class="table-wrap"><table class="table"><thead><tr>' + heads.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' + (rows.length ? rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') : '<tr><td colspan="' + heads.length + '" class="muted">' + empty + '</td></tr>') + '</tbody></table></div>'; }
  function chips(name, cur, opts) { return '<div class="tabs adm-chips" role="group">' + opts.map(function (o) { return '<button type="button" class="tab' + (o[0] === cur ? ' active' : '') + '" aria-pressed="' + (o[0] === cur) + '" data-act="filter" data-name="' + name + '" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>'; }
  function search(name, ph) { return '<input class="input adm-search" type="search" data-search="' + name + '" placeholder="' + ph + '" aria-label="' + ph + '" value="' + esc(st[name].q) + '">'; }
  function pager(name, total) { var p = st[name].page, last = Math.max(0, Math.ceil(total / PAGE) - 1); return last ? '<div class="row" style="justify-content:center;margin-top:14px">' + (p > 0 ? btn('이전', 'page', { name: name, v: p - 1 }) : '') + '<span class="faint">' + (p + 1) + ' / ' + (last + 1) + '</span>' + (p < last ? btn('다음', 'page', { name: name, v: p + 1 }) : '') + '</div>' : ''; }
  function ago(ms) { if (!ms) return '—'; var m = Math.round((Date.now() - ms) / 60000); return m < 60 ? Math.max(0, m) + '분 전' : m < 2880 ? Math.round(m / 60) + '시간 전' : Math.round(m / 1440) + '일 전'; }
  function num(n) { return Math.round(n).toLocaleString('ko-KR'); }
  function qs(o) { return new URLSearchParams(o).toString(); }
  // one measure per chart, one colour; values on hover/focus and in the table underneath
  function bars(title, days, vals, fmt) {
    var max = Math.max.apply(null, vals.concat([1]));
    return '<figure class="adm-chart"><figcaption><b>' + title + '</b><span class="faint">최대 ' + fmt(Math.max.apply(null, vals)) + '</span></figcaption><div class="adm-bars">' + vals.map(function (v, i) { var t = days[i] + ' · ' + fmt(v); return '<span tabindex="0" role="img" aria-label="' + t + '" data-tip="' + t + '"><i style="height:' + (v ? Math.max(3, v / max * 100) : 0) + '%"></i></span>'; }).join('') +
      '</div><div class="adm-axis"><span>' + days[0].slice(5) + '</span><span>' + days[days.length - 1].slice(5) + '</span></div><details><summary>표로 보기</summary>' + table(['날짜', title], days.map(function (d, i) { return [d, fmt(vals[i])]; }).reverse(), '') + '</details></figure>';
  }
  // promise-based form dialog: resolves with the values, or null when cancelled
  function ask(o) {
    return new Promise(function (resolve) {
      dlg.className = 'adm-dlg';
      dlg.innerHTML = '<form method="dialog"><h2>' + esc(o.title) + '</h2>' + (o.text ? '<p class="card-sub">' + esc(o.text) + '</p>' : '') + (o.fields || []).map(function (f) {
        var id = 'f_' + f.name, at = ' id="' + id + '" name="' + f.name + '"' + (f.required ? ' required' : '') + (f.max ? ' maxlength="' + f.max + '"' : '');
        if (f.type === 'check') return '<label class="check"><input type="checkbox"' + at + (f.value ? ' checked' : '') + '><span>' + esc(f.label) + '</span></label>';
        return '<div class="field"><label for="' + id + '">' + esc(f.label) + '</label>' + (f.type === 'area' ? '<textarea class="textarea" rows="4"' + at + '>' + esc(f.value || '') + '</textarea>' :
          f.type === 'select' ? '<select class="select"' + at + '>' + f.options.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === f.value ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') + '</select>' :
          '<input class="input" type="' + (f.type || 'text') + '"' + at + (f.type === 'password' ? ' autocomplete="current-password"' + (MD.preview ? ' readonly' : '') : '') + ' value="' + esc(f.type === 'password' && MD.preview ? 'preview-only' : f.value == null ? '' : f.value) + '"' + (f.attrs || '') + '>') + (f.hint ? '<p class="field-hint">' + esc(f.hint) + '</p>' : '') + '</div>';
      }).join('') + '<div class="row" style="justify-content:flex-end;margin-top:16px"><button type="button" class="btn btn-ghost btn-sm" data-x>취소</button><button type="submit" class="btn ' + (o.danger ? 'btn-danger' : 'btn-primary') + ' btn-sm">' + esc(o.ok || '확인') + '</button></div></form>';
      var form = dlg.querySelector('form'), out = null;
      form.addEventListener('submit', function (e) { e.preventDefault(); out = {}; (o.fields || []).forEach(function (f) { var el = form.elements[f.name]; out[f.name] = f.type === 'check' ? el.checked : el.value; }); dlg.close(); });
      form.querySelector('[data-x]').addEventListener('click', function () { dlg.close(); });
      dlg.addEventListener('close', function () { resolve(out); }, { once: true });
      dlg.showModal();
    });
  }
  async function call(method, path, json, done) { try { var r = await MD.api(method, path, json === undefined ? {} : { json: json }); if (done) MD.toast(typeof done === 'function' ? done(r) : done); return r || {}; } catch (e) { MD.toast(e.message); return null; } }

  // ---- tabs ----
  var VIEW = {
    overview: async function () {
      var d = await MD.api('GET', '/api/admin/overview'), t = d.todo, s = d.system;
      var todo = [
        [t.newInquiries, '새 문의', t.newInquiries ? '가장 오래된 문의 ' + ago(t.oldestInquiryAt) : '모두 확인했어요', 'inquiries', 'new'], [t.newReports, '신고된 곡', '확인 후 공개 유지·비공개·삭제', 'reports', ''],
        [t.hiddenTracks, '비공개 상태인 곡', '다시 공개하거나 삭제해 주세요', 'tracks', 'hidden'], [t.suspicious, '의심 재생 패턴', '최근 24시간', 'reports', ''], [t.failedJobs, '실패한 분리 작업', '최근 24시간', 'jobs', '']
      ];
      var kpi = function (label, w, total) { var diff = w.now - w.prev; return '<div class="stat"><span class="muted">' + label + '</span><b>' + num(w.now) + '</b><span class="faint">그 전 7일 ' + num(w.prev) + ' · ' + (diff > 0 ? '▲ ' + num(diff) : diff < 0 ? '▼ ' + num(-diff) : '변화 없음') + (total != null ? ' · 전체 ' + num(total) : '') + '</span></div>'; };
      var sys = function (ok, label, text) { return '<li>' + badge(ok === null ? '확인 필요' : ok ? '정상' : '꺼짐', ok === null ? 'warn' : ok ? 'ok' : 'bad') + ' <b>' + label + '</b> <span class="muted">' + esc(text) + '</span></li>'; };
      var lowDisk = s.disk && s.disk.freeBytes < 5e9;
      return '<div class="card"><h2>지금 할 일</h2><div class="adm-todo">' + todo.map(function (x) { return '<button type="button" data-act="goto" data-tab="' + x[3] + '" data-v="' + x[4] + '" class="' + (x[0] ? 'has' : '') + '"><b>' + x[0] + '</b><span>' + x[1] + '<small>' + x[2] + '</small></span></button>'; }).join('') + '</div></div>' +
        '<h2 class="adm-h">최근 7일</h2><div class="stat-grid">' + kpi('신규 가입', d.week.signups, d.totals.users) + kpi('유효 재생', d.week.plays) + kpi('올라온 곡', d.week.tracks, d.totals.tracks) + kpi('스템 분리', d.week.jobs) + '<div class="stat"><span class="muted">로그인한 회원</span><b>' + num(d.totals.active7) + '</b><span class="faint">최근 7일</span></div></div>' +
        '<h2 class="adm-h">최근 30일</h2><div class="adm-charts">' + [['signups', '신규 가입', '명'], ['plays', '유효 재생', '회'], ['tracks', '올라온 곡', '곡'], ['jobs', '스템 분리', '건']].map(function (m) { return bars(m[1], d.days, d.series[m[0]], function (v) { return num(v) + m[2]; }); }).join('') + '</div>' +
        '<div class="card" style="margin-top:18px"><h2>서버 상태</h2><ul class="adm-sys">' +
          sys(s.mail, '메일', s.mail ? '발송 설정됨' : '설정 안 됨 · 비밀번호 재설정과 문의 답장을 쓸 수 없어요') + sys(s.separation.ok, '스템 분리 엔진', s.separation.ok ? s.separation.engine : s.separation.note) + sys(s.assistant, 'Claude AI', s.assistant ? 'API 키 설정됨' : 'API 키 없음 · 기본 채팅만 동작') +
          sys(s.backupAt ? (Date.now() - s.backupAt < 36 * 3600e3 ? true : null) : null, '백업', s.backupAt ? '마지막 백업 ' + ago(s.backupAt) : s.backupConfigured ? '백업 파일이 아직 없어요' : '백업 위치(BACKUP_DIR)가 설정되지 않았어요') +
          (s.disk ? sys(lowDisk ? null : true, '디스크', MD.fmtBytes(s.disk.freeBytes) + ' 남음 / 전체 ' + MD.fmtBytes(s.disk.totalBytes)) : '') + '</ul><p class="faint" style="margin:10px 0 0">데이터베이스 ' + MD.fmtBytes(s.dbBytes || 0) + ' · 서버 켜진 지 ' + ago(Date.now() - s.uptimeSec * 1000).replace(' 전', '') + ' · Node ' + esc(s.node) + '</p></div>';
    },
    users: async function () {
      var q = st.users, d = await MD.api('GET', '/api/admin/users?' + qs({ q: q.q, filter: q.filter, limit: PAGE, offset: q.page * PAGE }));
      return '<div class="card"><div class="row space"><h2>회원 ' + num(d.total) + '명</h2><div class="row">' + search('users', '이메일 · 닉네임 검색') + btn('CSV 내려받기', 'csv-users') + '</div></div>' + chips('users', q.filter, [['all', '전체'], ['new7', '최근 7일 가입'], ['unverified', '이메일 미인증'], ['blocked', '정지됨'], ['admin', '관리자']]) +
        table(['이메일', '닉네임', '상태', '곡', '분리', '가입', '마지막 로그인', ''], d.users.map(function (u) { return [esc(u.email) + (u.hasNote ? ' <span title="메모 있음">📝</span>' : ''), esc(u.name) || '<span class="faint">없음</span>', (u.role === 'admin' ? badge('관리자', 'ok') + ' ' : '') + (u.blocked ? badge('정지됨', 'bad') : u.emailVerified ? badge('인증됨') : badge('미인증', 'warn')), u.tracks, u.jobs, '<span class="mono">' + MD.fmtDate(u.createdAt) + '</span>', u.lastLoginAt ? ago(u.lastLoginAt) : '—', btn('자세히', 'user', { id: u.id })]; }), '조건에 맞는 회원이 없어요.') + pager('users', d.total) + '</div>';
    },
    tracks: async function () {
      var q = st.tracks, d = await MD.api('GET', '/api/admin/tracks?' + qs({ q: q.q, status: q.status, limit: PAGE, offset: q.page * PAGE }));
      return '<div class="card"><div class="row space"><h2>차트 곡 ' + num(d.total) + '곡</h2>' + search('tracks', '제목 · 아티스트 · 이메일 검색') + '</div>' + chips('tracks', q.status, [['', '전체'], ['published', '공개'], ['hidden', '비공개'], ['featured', '추천 중']]) + trackTable(d.tracks, true) + pager('tracks', d.total) + '<p class="faint" style="margin:12px 0 0">추천한 곡은 차트 맨 위 "운영자 추천"에 나와요. 순위 계산에는 영향을 주지 않아요.</p></div>';
    },
    reports: async function () {
      var r = await Promise.all([MD.api('GET', '/api/admin/reports'), MD.api('GET', '/api/admin/suspicious')]), rp = r[0].reports, su = r[1].tracks;
      return '<div class="card"><h2>신고된 곡</h2><p class="card-sub">조치하면 그 곡의 신고가 모두 처리 완료로 바뀌어요.</p>' + table(['접수', '곡', '사유', '내용', '곡 상태', '조치'], rp.map(function (x) { return [(x.status === 'new' ? badge('새 신고', 'warn') : badge('처리됨')) + '<div class="faint">' + ago(x.createdAt) + '</div>', songLink(x.trackId, x.title, x.artist), REASON[x.reason] || esc(x.reason), '<span class="muted">' + esc(x.message) + '</span>', tb(x.trackStatus), x.trackStatus === 'removed' ? '' : modButtons(x.trackId, x.title, x.trackStatus, x.status === 'new')]; }), '접수된 신고가 없어요.') + '</div>' +
        '<div class="card"><h2>의심 재생 패턴 (최근 24시간)</h2><p class="card-sub">순위에는 이미 낮게 반영돼요. 자동으로 지우지 않으니 확인 후 판단해 주세요.</p>' + table(['곡', '청취자', '신뢰 낮은 비율', '접속 주소 수', '상태', '조치'], su.map(function (x) { return [songLink(x.trackId, x.title, x.artist), x.viewers, Math.round(x.lowTrustShare * 100) + '%', x.distinctAddresses, tb(x.status), modButtons(x.trackId, x.title, x.status, true)]; }), '의심되는 곡이 없어요.') + '</div>';
    },
    inquiries: async function () {
      var q = st.inquiries, d = await MD.api('GET', '/api/admin/inquiries?' + qs({ q: q.q, status: q.status }));
      return '<div class="card"><div class="row space"><h2>문의</h2>' + search('inquiries', '이메일 · 내용 검색') + '</div>' + chips('inquiries', q.status, [['new', '새 문의'], ['read', '확인함'], ['done', '처리 완료'], ['', '전체']]) + '</div>' + (d.inquiries.length ? d.inquiries.map(function (i) {
        return '<article class="card"><div class="row space"><div>' + badge(CAT[i.category] || i.category) + ' ' + badge(IST[i.status], i.status === 'new' ? 'warn' : i.status === 'done' ? 'ok' : '') + ' <b>' + esc(i.name || '이름 없음') + '</b> <span class="muted">' + esc(i.email) + '</span></div><span class="faint">' + MD.fmtDate(i.createdAt) + '</span></div><p class="adm-msg">' + esc(i.message) + '</p>' +
          (i.reply ? '<div class="adm-reply"><b>보낸 답장</b> <span class="faint">' + MD.fmtDate(i.repliedAt) + '</span><p class="adm-msg">' + esc(i.reply) + '</p></div>' : '') + (i.note ? '<p class="adm-note">메모: ' + esc(i.note) + '</p>' : '') +
          '<div class="row">' + btn(i.reply ? '다시 답장' : '답장하기', 'reply', { id: i.id, email: i.email }, 'btn-primary') + (i.status === 'new' ? btn('확인함으로', 'inq-status', { id: i.id, v: 'read' }) : '') + (i.status !== 'done' ? btn('처리 완료', 'inq-status', { id: i.id, v: 'done' }) : btn('다시 열기', 'inq-status', { id: i.id, v: 'read' })) + btn('메모', 'inq-note', { id: i.id, note: i.note }) + (i.userId ? btn('회원 보기', 'user', { id: i.userId }) : '') + btn('삭제', 'inq-del', { id: i.id }, 'btn-danger') + '</div></article>';
      }).join('') : '<p class="muted">해당하는 문의가 없어요.</p>');
    },
    jobs: async function () {
      var d = await MD.api('GET', '/api/admin/jobs');
      return '<div class="card"><h2>스템 분리 작업</h2><p class="card-sub">최근 100건이에요. 곡 파일의 내용은 운영자도 볼 수 없게 이름과 상태만 보여줘요.</p>' + table(['요청', '회원', '상태', '걸린 시간', '보관', '오류', ''], d.jobs.map(function (j) { var s = JST[j.status] || [j.status]; return ['<span class="mono">' + MD.fmtDate(j.createdAt) + '</span>', esc(j.email), badge(s[0], s[1]) + (j.status === 'running' ? ' ' + Math.round(j.progress || 0) + '%' : ''), j.finishedAt && j.startedAt ? Math.round((j.finishedAt - j.startedAt) / 1000) + '초' : '—', j.retention === 'once' ? '다운로드 후 삭제' : '24시간', '<span class="muted">' + esc(j.error || '') + '</span>', j.status === 'running' ? '' : btn(j.status === 'queued' ? '취소' : '삭제', 'job-del', { id: j.id }, 'btn-danger')]; }), '분리 작업이 없어요.') + '</div>';
    },
    notices: async function () {
      var d = await MD.api('GET', '/api/admin/notices');
      return '<div class="card"><div class="row space"><div><h2>공지</h2><p class="card-sub" style="margin:4px 0 0">켜진 공지는 모든 페이지 아래에 나와요(최대 3개). 방문자가 닫으면 그 사람에게는 다시 나오지 않아요.</p></div>' + btn('새 공지', 'notice-new', {}, 'btn-primary') + '</div><div style="margin-top:14px">' + table(['공지', '상태', '종료', '등록', ''], d.notices.map(function (n) { var over = n.endsAt && n.endsAt < Date.now(); return [(n.level === 'warn' ? badge('중요', 'warn') + ' ' : '') + '<b>' + esc(n.title) + '</b><div class="muted">' + esc(n.body) + '</div>', over ? badge('기간 끝남') : n.active ? badge('표시 중', 'ok') : badge('꺼짐'), n.endsAt ? MD.fmtDate(n.endsAt) : '직접 끌 때까지', ago(n.createdAt), '<div class="row">' + btn(n.active ? '끄기' : '켜기', 'notice-set', { id: n.id, v: n.active ? 0 : 1 }) + btn('삭제', 'notice-del', { id: n.id }, 'btn-danger') + '</div>']; }), '등록한 공지가 없어요.') + '</div></div>';
    },
    usage: async function () {
      var d = await MD.api('GET', '/api/admin/usage'), u = d.usage, t = u.totals, e = u.estimate, b = u.budget, krw = function (n) { return num(n) + '원'; };
      return (u.pricesSet ? '' : '<div class="notice warn" style="margin-bottom:14px"><b>단가가 설정되지 않았어요.</b> 서버 환경변수(FIXED_MONTHLY_KRW, COST_PER_GB_TRANSFER_KRW 등)에 호스팅 청구서의 단가를 넣으면 추정 비용이 계산돼요.</div>') +
        '<div class="card"><div class="row space"><div><h2>' + u.month + ' 추정 서버 비용</h2><p class="card-sub" style="margin:4px 0 0">입력한 단가로 계산한 <b>추정치</b>예요. 실제 청구서와 다를 수 있어요.</p></div><b style="font-size:26px">' + krw(e.total) + '</b></div>' +
        (b.monthlyKrw ? '<div class="progress"><i style="width:' + Math.min(100, b.usedPct) + '%;' + (b.exceeded ? 'background:var(--danger)' : '') + '"></i></div><p class="faint" style="margin:8px 0 0">월 예산 ' + krw(b.monthlyKrw) + ' 중 ' + b.usedPct + '% 사용' + (b.exceeded ? ' · 예산에 도달해서 스템 분리와 AI 엔지니어를 멈췄어요' : '') + '</p>' : '<p class="faint" style="margin:10px 0 0">월 예산(MONTHLY_BUDGET_KRW)을 정하면 넘을 때 스템 분리와 AI 엔지니어를 자동으로 멈춰요.</p>') +
        '<div style="margin-top:12px">' + table(['항목', '사용량', '추정 비용'], [['고정비', '—', krw(e.fixed)], ['전송량', MD.fmtBytes(t.streamBytes + t.downloadBytes), krw(e.transfer)], ['저장', MD.fmtBytes(u.now.filesBytes + u.now.tracksBytes), krw(e.storage)], ['스템 분리', t.separationsDone + '건 · ' + t.separationMinutes + '분', krw(e.separation)], ['AI 엔지니어', t.assistantCalls + '회 · ' + num((t.assistantInTokens + t.assistantOutTokens) / 1000) + 'K 토큰', krw(e.assistant)], ['메일', t.mailsSent + '통', '—']], '') + '</div></div>' +
        '<div class="adm-charts">' + bars('전송량', d.series.map(function (x) { return x.day; }), d.series.map(function (x) { return x.streamBytes + x.downloadBytes; }), MD.fmtBytes) + bars('받은 업로드', d.series.map(function (x) { return x.day; }), d.series.map(function (x) { return x.uploadBytes; }), MD.fmtBytes) + '</div>';
    },
    settings: async function () {
      var s = (await MD.api('GET', '/api/admin/settings')).settings;
      return '<div class="card"><h2>기능 켜고 끄기</h2><p class="card-sub">바꾸면 바로 적용돼요. 서버를 다시 켤 필요가 없어요.</p>' + Object.keys(s).filter(function (k) { return typeof s[k] === 'boolean'; }).map(function (k) { return '<label class="adm-set"><span><b>' + SETTING[k][0] + '</b><small>' + SETTING[k][1] + '</small></span><input type="checkbox" role="switch" data-set="' + k + '"' + (s[k] ? ' checked' : '') + '></label>'; }).join('') + '</div>' +
        '<div class="card"><h2>하루 제한</h2><form id="limits">' + Object.keys(s).filter(function (k) { return typeof s[k] === 'number'; }).map(function (k) { return '<label class="adm-set"><span><b>' + SETTING[k][0] + '</b><small>' + SETTING[k][1] + '</small></span><input class="input" style="width:100px" type="number" min="1" max="1000" required name="' + k + '" value="' + s[k] + '"></label>'; }).join('') + '<button class="btn btn-primary btn-sm" style="margin-top:14px">저장</button></form></div>' +
        '<div class="notice">메일, API 키, 비용 단가, 예산은 보안을 위해 서버의 환경 설정 파일에서만 바꿀 수 있어요.</div>';
    },
    log: async function () {
      var d = await MD.api('GET', '/api/admin/log?' + qs({ limit: PAGE, offset: st.log.page * PAGE }));
      return '<div class="card"><h2>관리자 활동 기록</h2><p class="card-sub">누가 언제 무엇을 했는지 남아요. 회원 정보 열람도 기록하고, 이 화면에서는 지울 수 없어요.</p>' + table(['시각', '관리자', '한 일', '대상', '내용'], d.entries.map(function (l) { return ['<span class="mono">' + MD.fmtDate(l.at) + '</span>', esc(l.admin), ACTION[l.action] || esc(l.action), esc(l.action === 'setting_changed' && SETTING[l.target] ? SETTING[l.target][0] : l.target), '<span class="muted">' + esc(l.detail) + '</span>']; }), '아직 기록이 없어요.') +
        '<div class="row" style="justify-content:center;margin-top:14px">' + (st.log.page ? btn('이전', 'page', { name: 'log', v: st.log.page - 1 }) : '') + (d.entries.length === PAGE ? btn('다음', 'page', { name: 'log', v: st.log.page + 1 }) : '') + '</div></div>';
    }
  };
  function tb(s) { var x = TST[s] || [s]; return badge(x[0], x[1]); }
  function songLink(id, title, artist) { return '<a class="adm-link" href="chart.html#t=' + esc(id) + '" target="_blank" rel="noopener">' + esc(title) + '</a><div class="faint">' + esc(artist) + '</div>'; }
  function modButtons(id, title, status, keep) { return '<div class="adm-acts">' + (keep && status === 'published' ? btn('이상 없음', 'track-set', { id: id, title: title, v: 'published' }) : '') + (status === 'hidden' ? btn('다시 공개', 'track-set', { id: id, title: title, v: 'published' }) : btn('비공개', 'track-set', { id: id, title: title, v: 'hidden' })) + btn('삭제', 'track-set', { id: id, title: title, v: 'removed' }, 'btn-danger') + '</div>'; }
  function trackTable(list, owner) {
    return table(['곡', 'AI 표시 · 근거', '상태', '재생', '좋아요', '신고'].concat(owner ? ['올린 회원'] : []).concat(['올린 때', '조치']), list.map(function (t) {
      return [songLink(t.id, t.title, t.artist), '<span class="muted">보컬 ' + ORIGIN[t.vocal] + ' · 작사 ' + ORIGIN[t.lyrics] + ' · 작곡 ' + ORIGIN[t.composition] + '<br>' + (PLAN[t.plan] || '') + (t.tool ? ' · ' + esc(t.tool) : '') + '</span>', tb(t.status) + (t.featured ? ' ' + badge('추천', 'ok') : ''), num(t.plays), num(t.likes), t.reports || '—'].concat(owner ? [btn(esc(t.ownerEmail), 'user', { id: t.ownerId })] : []).concat([ago(t.createdAt), '<div class="adm-acts">' + (t.status === 'published' ? btn(t.featured ? '추천 해제' : '추천', 'feature', { id: t.id, v: t.featured ? 0 : 1 }) : '') + modButtons(t.id, t.title, t.status, false) + '</div>']);
    }), '해당하는 곡이 없어요.');
  }

  async function openUser(id) {
    var d; try { d = await MD.api('GET', '/api/admin/users/' + id); } catch (e) { MD.toast(e.message); return; }
    var u = d.user, self = u.id === nav.user.id, locked = self || u.role === 'admin', D = { id: u.id, email: u.email };
    dlg.className = 'adm-dlg wide';
    dlg.innerHTML = '<div class="row space"><div><h2>' + esc(u.name || '이름 없음') + '</h2><p class="muted" style="margin:0">' + esc(u.email) + '</p></div><button type="button" class="btn btn-ghost btn-sm" data-act="close">닫기</button></div>' +
      '<p style="margin:12px 0">' + (u.role === 'admin' ? badge('관리자', 'ok') + ' ' : '') + (u.emailVerified ? badge('이메일 인증됨', 'ok') : badge('이메일 미인증', 'warn')) + ' ' + (u.blocked ? badge('정지됨', 'bad') : badge('정상')) + '</p>' + (u.blocked ? '<div class="notice warn">' + MD.fmtDate(u.blockedAt) + '에 정지' + (u.blockReason ? ' · 사유: ' + esc(u.blockReason) : '') + '</div>' : '') +
      '<dl class="adm-dl"><dt>가입</dt><dd>' + MD.fmtDate(u.createdAt) + '</dd><dt>마지막 로그인</dt><dd>' + MD.fmtDate(u.lastLoginAt) + '</dd><dt>로그인된 기기</dt><dd>' + u.sessions + '대</dd><dt>하루 스템 분리</dt><dd>' + (u.jobsPerDay == null ? '기본값 (' + u.defaultJobsPerDay + '회)' : u.jobsPerDay + '회 (개별 설정)') + '</dd><dt>운영 메모</dt><dd>' + (esc(u.note) || '<span class="faint">없음</span>') + '</dd></dl>' +
      '<div class="row">' + btn('메모', 'u-note', { id: u.id, note: u.note }) + btn('분리 횟수', 'u-quota', { id: u.id, v: u.jobsPerDay == null ? '' : u.jobsPerDay }) + (u.emailVerified ? '' : btn('인증 메일 보내기', 'u-mail', { id: u.id, v: 'verify' })) + btn('비밀번호 재설정 메일', 'u-mail', { id: u.id, v: 'reset' }) + (self ? '' : btn('모든 기기 로그아웃', 'u-logout', D)) + '</div>' +
      (self ? '' : '<div class="row" style="margin-top:8px">' + (locked ? '' : btn(u.blocked ? '정지 해제' : '이용 정지', 'u-block', { id: u.id, email: u.email, v: u.blocked ? 0 : 1 }, u.blocked ? 'btn-ghost' : 'btn-danger')) + btn(u.role === 'admin' ? '관리자 해제' : '관리자로 지정', 'u-role', { id: u.id, email: u.email, v: u.role === 'admin' ? 'user' : 'admin' }) + (locked ? '' : btn('회원 삭제', 'u-del', D, 'btn-danger')) + '</div>') +
      '<h3>올린 곡 ' + d.tracks.length + '</h3>' + trackTable(d.tracks, false) +
      '<h3>스템 분리 ' + d.jobs.length + '</h3>' + table(['요청', '상태', '오류'], d.jobs.map(function (j) { var s = JST[j.status] || [j.status]; return [MD.fmtDate(j.createdAt), badge(s[0], s[1]), esc(j.error || '')]; }), '없어요.') +
      '<h3>문의 ' + d.inquiries.length + '</h3>' + table(['접수', '종류', '내용', '상태'], d.inquiries.map(function (i) { return [MD.fmtDate(i.createdAt), CAT[i.category] || esc(i.category), esc(i.message.slice(0, 120)), IST[i.status]]; }), '없어요.') +
      '<h3>최근 활동</h3>' + table(['시각', '내용', '대상'], d.activity.map(function (a) { return [MD.fmtDate(a.at), USER_ACT[a.action] || esc(a.action), '<span class="muted">' + esc(a.detail) + '</span>']; }), '없어요.');
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  }

  // ---- actions ----
  var PW = { name: 'password', label: '내 관리자 비밀번호', type: 'password', required: true };
  async function patchUser(id, json, msg) { var r = await call('PATCH', '/api/admin/users/' + id, json, msg); render(); await openUser(id); return r; }
  var ACT = {
    close: function () { dlg.close(); },
    goto: function (d) { if (d.tab === 'inquiries' || d.tab === 'tracks') { st[d.tab].status = d.v; st[d.tab].q = ''; } go(d.tab); },
    filter: function (d) { var s = st[d.name]; s[d.name === 'users' ? 'filter' : 'status'] = d.v; s.page = 0; render(); },
    page: function (d) { st[d.name].page = Number(d.v); render(); window.scrollTo(0, 0); },
    user: function (d) { return openUser(d.id); },
    'csv-users': async function () {
      if (!await ask({ title: '회원 목록 내려받기', text: '지금 조건에 맞는 회원의 이메일과 닉네임이 파일로 저장돼요. 개인정보이니 안전하게 보관하고, 다 쓴 뒤 지워주세요. 내려받은 사실은 활동 기록에 남아요.', ok: '내려받기' })) return;
      var r = await call('GET', '/api/admin/users?' + qs({ q: st.users.q, filter: st.users.filter, export: 1 })); if (!r) return;
      // a leading = + - @ would run as a formula in Excel, so neutralise it
      var cell = function (v) { v = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
      var rows = [['이메일', '닉네임', '권한', '인증', '정지', '곡', '분리', '가입', '마지막 로그인']].concat(r.users.map(function (u) { return [u.email, u.name, u.role === 'admin' ? '관리자' : '회원', u.emailVerified ? 'Y' : 'N', u.blocked ? 'Y' : 'N', u.tracks, u.jobs, MD.fmtDate(u.createdAt), u.lastLoginAt ? MD.fmtDate(u.lastLoginAt) : '']; }));
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map(function (x) { return x.map(cell).join(','); }).join('\r\n')], { type: 'text/csv' })); a.download = 'mixdeck-members.csv'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    },
    'u-note': async function (d) { var v = await ask({ title: '운영 메모', text: '회원에게는 보이지 않아요.', fields: [{ name: 'note', label: '메모', type: 'area', value: d.note, max: 1000 }], ok: '저장' }); if (v) await patchUser(d.id, { note: v.note }, '저장했어요'); else await openUser(d.id); },
    'u-quota': async function (d) { var v = await ask({ title: '하루 스템 분리 횟수', fields: [{ name: 'n', label: '횟수', type: 'number', value: d.v, attrs: ' min="0" max="1000"', hint: '비워두면 전체 기본값을 따라요. 0이면 분리를 쓸 수 없어요.' }], ok: '저장' }); if (v) await patchUser(d.id, { jobsPerDay: v.n === '' ? null : Number(v.n) }, '저장했어요'); else await openUser(d.id); },
    'u-mail': async function (d) { await call('POST', '/api/admin/users/' + d.id + '/mail', { kind: d.v }, '메일을 보냈어요'); },
    'u-logout': async function (d) { await call('POST', '/api/admin/users/' + d.id + '/logout', {}, '모든 기기에서 로그아웃했어요'); await openUser(d.id); },
    'u-block': async function (d) {
      if (d.v === '0') return patchUser(d.id, { blocked: false }, '정지를 해제했어요');
      var v = await ask({ title: d.email + ' 이용 정지', text: '바로 모든 기기에서 로그아웃되고, 올린 곡이 차트에서 숨겨져요. 언제든 해제할 수 있어요.', danger: true, ok: '정지', fields: [{ name: 'reason', label: '사유 (운영자에게만 보여요)', type: 'area', required: true, max: 300 }] });
      if (v) await patchUser(d.id, { blocked: true, reason: v.reason }, '이용을 정지했어요'); else await openUser(d.id);
    },
    'u-role': async function (d) { var on = d.v === 'admin', v = await ask({ title: d.email + (on ? ' 관리자로 지정' : ' 관리자 해제'), text: on ? '회원 정보 열람, 곡 삭제, 설정 변경을 포함해 모든 관리자 기능을 쓸 수 있게 돼요. 믿을 수 있는 사람인지 확인하세요.' : '이 계정은 관리자 페이지를 더 이상 쓸 수 없어요.', danger: !on, fields: [PW], ok: on ? '지정' : '해제' }); if (v) await patchUser(d.id, { role: d.v, password: v.password }, '권한을 바꿨어요'); else await openUser(d.id); },
    'u-del': async function (d) {
      var v = await ask({ title: '회원 영구 삭제', text: '계정, 올린 곡, 서버에 남은 파일이 모두 지워지고 되돌릴 수 없어요. 잠시 막으려면 이용 정지를 쓰세요.', danger: true, ok: '영구 삭제', fields: [{ name: 'confirmEmail', label: '확인을 위해 회원 이메일을 적어주세요: ' + d.email, required: true }, { name: 'reason', label: '사유', max: 300 }, PW] });
      if (!v) return openUser(d.id);
      if (await call('DELETE', '/api/admin/users/' + d.id, v, '회원을 삭제했어요')) render(); else await openUser(d.id);
    },
    feature: async function (d) { await call('PATCH', '/api/admin/tracks/' + d.id, { featured: d.v === '1' }, d.v === '1' ? '추천에 올렸어요' : '추천에서 내렸어요'); after(d); },
    'track-set': async function (d) {
      var body = { status: d.v };
      if (d.v !== 'published') {
        var gone = d.v === 'removed', v = await ask({ title: '"' + d.title + '" ' + (gone ? '영구 삭제' : '비공개'), text: gone ? '서버에서 파일까지 지워지고 되돌릴 수 없어요.' : '차트에서 숨겨지고, 나중에 다시 공개할 수 있어요.', danger: gone, ok: gone ? '영구 삭제' : '비공개', fields: [{ name: 'reason', label: gone ? '사유' : '사유 (올린 회원의 내 곡 화면에도 보여요)', type: 'area', max: 300 }, { name: 'notify', label: '올린 회원에게 사유를 메일로 알리기', type: 'check', value: true }] });
        if (!v) return reopen(d); body.reason = v.reason; body.notify = v.notify;
      }
      await call('PATCH', '/api/admin/tracks/' + d.id, body, function (r) { return '처리했어요' + (body.notify ? (r.notified ? ' · 메일을 보냈어요' : ' · 메일은 보내지 못했어요') : ''); }); after(d);
    },
    reply: async function (d) { var v = await ask({ title: '답장하기', text: d.email + '(으)로 메일을 보내고, 문의를 처리 완료로 바꿔요. 회원이 보낸 문의라면 회원의 내 문의 화면에도 답장이 보여요.', ok: '보내기', fields: [{ name: 'text', label: '답장 내용', type: 'area', required: true, max: 5000 }] }); if (v && await call('POST', '/api/admin/inquiries/' + d.id + '/reply', { text: v.text }, function (r) { return r.mailed === false ? '답장을 저장했어요 · 메일은 안 나가고 회원의 내 문의 화면에만 보여요' : '답장을 보냈어요'; })) render(); },
    'inq-status': async function (d) { await call('PATCH', '/api/admin/inquiries/' + d.id, { status: d.v }, '상태를 바꿨어요'); render(); },
    'inq-note': async function (d) { var v = await ask({ title: '문의 메모', text: '문의한 사람에게는 보이지 않아요.', fields: [{ name: 'note', label: '메모', type: 'area', value: d.note, max: 1000 }], ok: '저장' }); if (v) { await call('PATCH', '/api/admin/inquiries/' + d.id, { note: v.note }, '저장했어요'); render(); } },
    'inq-del': async function (d) { if (await ask({ title: '문의 삭제', text: '문의 내용과 연락처가 지워지고 되돌릴 수 없어요.', danger: true, ok: '삭제' })) { await call('DELETE', '/api/admin/inquiries/' + d.id, {}, '삭제했어요'); render(); } },
    'job-del': async function (d) { if (await ask({ title: '분리 작업 삭제', text: '작업 기록과 남아 있는 결과 파일이 지워져요.', danger: true, ok: '삭제' })) { await call('DELETE', '/api/admin/jobs/' + d.id, {}, '삭제했어요'); render(); } },
    'notice-new': async function () {
      var v = await ask({ title: '새 공지', ok: '올리기', fields: [{ name: 'title', label: '제목', required: true, max: 80 }, { name: 'body', label: '내용', type: 'area', max: 500 }, { name: 'level', label: '종류', type: 'select', value: 'info', options: [['info', '일반 안내'], ['warn', '중요 (점검·장애)']] }, { name: 'endsAt', label: '자동으로 끝나는 시각 (선택)', type: 'datetime-local' }] });
      if (v && await call('POST', '/api/admin/notices', { title: v.title, body: v.body, level: v.level, endsAt: v.endsAt ? new Date(v.endsAt).getTime() : null }, '공지를 올렸어요')) render();
    },
    'notice-set': async function (d) { await call('PATCH', '/api/admin/notices/' + d.id, { active: d.v === '1' }, d.v === '1' ? '공지를 켰어요' : '공지를 껐어요'); render(); },
    'notice-del': async function (d) { if (await ask({ title: '공지 삭제', danger: true, ok: '삭제' })) { await call('DELETE', '/api/admin/notices/' + d.id, {}, '삭제했어요'); render(); } }
  };
  var fromUser = null; // a track handled from inside the member window returns to that window
  function reopen() { if (fromUser) return openUser(fromUser); }
  function after() { render(); return reopen(); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b || !ACT[b.dataset.act]) return;
    if (b.dataset.act === 'user') fromUser = b.dataset.id; else if (!dlg.contains(b)) fromUser = null;
    Promise.resolve(ACT[b.dataset.act](Object.assign({}, b.dataset))).catch(function (x) { MD.toast(x.message); });
  });
  panel.addEventListener('change', async function (e) { var k = e.target.getAttribute('data-set'); if (!k) return; var j = {}; j[k] = e.target.checked; if (!await call('PATCH', '/api/admin/settings', j, SETTING[k][0] + (e.target.checked ? ' 켬' : ' 끔'))) e.target.checked = !e.target.checked; });
  panel.addEventListener('submit', async function (e) { if (e.target.id !== 'limits') return; e.preventDefault(); var j = {}; [].forEach.call(e.target.querySelectorAll('input'), function (i) { j[i.name] = Number(i.value); }); await call('PATCH', '/api/admin/settings', j, '저장했어요'); });
  var typing; panel.addEventListener('input', function (e) { var n = e.target.getAttribute('data-search'); if (!n) return; clearTimeout(typing); typing = setTimeout(function () { st[n].q = e.target.value.trim(); st[n].page = 0; render(n); }, 350); });
  function showTip(e) { var b = e.target.closest && e.target.closest('[data-tip]'); if (!b) { tip.hidden = true; return; } var r = b.getBoundingClientRect(); tip.textContent = b.dataset.tip; tip.hidden = false; tip.style.left = Math.max(8, Math.min(innerWidth - tip.offsetWidth - 8, r.left + r.width / 2 - tip.offsetWidth / 2)) + 'px'; tip.style.top = (r.top - tip.offsetHeight - 6) + 'px'; }
  panel.addEventListener('pointermove', showTip); panel.addEventListener('pointerdown', showTip); panel.addEventListener('focusin', showTip); panel.addEventListener('pointerleave', function () { tip.hidden = true; });

  function badges(s) { [['inquiries', s.newInquiries], ['reports', s.newReports]].forEach(function (x) { var b = document.querySelector('#tabs [data-tab="' + x[0] + '"] .badge'); b.hidden = !x[1]; b.textContent = x[1]; }); }
  async function render(focus) {
    var my = ++seq, html;
    document.querySelectorAll('#tabs [data-tab]').forEach(function (b) { var on = b.dataset.tab === st.tab; b.classList.toggle('active', on); if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    MD.api('GET', '/api/admin/stats').then(badges, function () {});
    try { html = await VIEW[st.tab](); } catch (e) { html = '<div class="notice warn"><b>불러오지 못했어요.</b> ' + esc(e.message) + '</div>'; }
    if (my !== seq) return;
    tip.hidden = true; panel.innerHTML = html;
    if (typeof focus === 'string') { var i = panel.querySelector('[data-search="' + focus + '"]'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }
  }
  function go(t) { if (!VIEW[t]) t = 'overview'; st.tab = t; if (location.hash !== '#' + t) history.replaceState(null, '', '#' + t); panel.innerHTML = '<p class="muted">불러오는 중…</p>'; var b = document.querySelector('#tabs [data-tab="' + t + '"]'); if (b && b.scrollIntoView && innerWidth < 960) b.scrollIntoView({ block: 'nearest', inline: 'center' }); render(); }
  $('tabs').addEventListener('click', function (e) { var b = e.target.closest('[data-tab]'); if (b) go(b.dataset.tab); });
  window.addEventListener('hashchange', function () { go(location.hash.slice(1)); });
  go(location.hash.slice(1));
})();
