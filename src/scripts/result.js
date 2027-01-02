/* 전송 결과 화면 — 문자(pages/result.html) · 알림톡(result-alim.html) · 예약관리(reserve.html). 모양은 styles/pages/result.css
 *
 * 서버가 할 일은 이벤트로 알린다(바깥 .result에서 받는다. detail에 값이 들어 있다). data-preview가 있으면 서버 없이 화면만 바뀐다.
 *   공통      search(from, to, field, query) · page(page) · detail(id) · save(title, text: 보관함에 저장)
 *   result:   export(from, to, field, query) · delete(id) · resend(id, title, text) · resend-failed(id) · export-failed(id)
 *   reserve:  cancel(id) · update(id, title, dt, from) · text(id, text) · people(id, action: edit|add|delete, people)
 * 서버가 상세를 채워서 돌려줄 때: 두 [data-panel]의 hidden을 빼고, 그 줄(tr)에 class="is-open"을, 받는 사람 줄에 data-person="번호"를 붙인다.
 * 이름 앞에는 result: 또는 reserve:가 붙는다(예: result:search). preventDefault()하면 화면이 바뀌지 않는다.
 * 여기의 검사는 안내용이다. 기간·예약 시간(10분 전)·번호 형식·글자 수·권한은 서버에서 반드시 다시 확인한다. */
(function () {
  "use strict";
  var root = document.querySelector(".result[data-result], .result[data-reserve]");
  if (!root) return;
  var $ = function (s, r) { return (r || root).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || root).querySelectorAll(s)); };
  var reserve = root.hasAttribute("data-reserve"), preview = root.hasAttribute("data-preview"), key = preview ? location.hash.slice(1) : "";
  var PAGE = 7, WAIT = 10; /* 한 화면에 보이는 줄 수 · 예약을 바꿀 수 있는 시간(분) */
  var body = $("[data-rows]"), panels = $$("[data-panel]"), main = $(".result-main"), query = $("[data-query]"), dates = $$("[data-date]");
  var digits = function (v) { return v.replace(/\D/g, ""); }, won = function (n) { return Number(n).toLocaleString("ko-KR"); };
  var z = function (n) { return ("0" + n).slice(-2); }, day = function (d) { return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()); };
  /* 한글·기호는 2byte, 영문·숫자·줄바꿈은 1byte */
  var bytes = function (s) { var n = 0; Array.from(s.replace(/\r\n/g, "\n")).forEach(function (c) { n += c.codePointAt(0) > 127 ? 2 : 1; }); return n; };
  function emit(name, detail) { return root.dispatchEvent(new CustomEvent((reserve ? "reserve:" : "result:") + name, { bubbles: true, cancelable: true, detail: detail || {} })) && preview; }
  function error(id, on, field, words) {
    var p = document.getElementById(id); if (words) p.lastChild.textContent = words;
    p.hidden = !on; if (field) { if (on) field.setAttribute("aria-invalid", "true"); else field.removeAttribute("aria-invalid"); }
    return on;
  }
  var toastTimer;
  function toast(words, tone) {
    var t = document.querySelector(".result-toast");
    if (!t) { t = document.createElement("div"); t.setAttribute("role", "status"); document.body.append(t); }
    t.className = "toast result-toast toast--" + (tone || "success"); t.textContent = words; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; }, 3500);
  }
  function download(name, rows) {
    var csv = "\uFEFF" + rows.map(function (r) { return r.map(function (v) { return '"' + String(v).replace(/"/g, '""') + '"'; }).join(","); }).join("\r\n");
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" })); a.download = name;
    document.body.append(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  var tone = function (s) { return { 완료: "success", 전송완료: "success", 성공: "success", 발송중: "info", 예약중: "info", "오늘 발송": "warning", 일부실패: "warning", 전송중: "warning", 실패: "danger", 전송취소: "danger" }[s] || "neutral"; };
  function badge(b, s) { b.className = "badge badge--" + tone(s); b.textContent = s; return b; }

  /* ───────────── 목록 ───────────── */
  var rows = function () { return $$("tr", body); }, page = 1, opened = null, opener = null;
  var title = function (r) { return $(".cell-title", r).textContent; }, status = function (r) { return $(".badge", r).textContent; };
  var asDate = function (dt) { var m = /(\d{4})\D(\d{2})\D(\d{2}) (\d{1,2}):(\d{2})/.exec(dt || ""); return m ? new Date(+m[1], m[2] - 1, +m[3], +m[4], +m[5]) : null; };
  var cancelled = function (r) { return status(r) === "전송취소"; };
  var late = function (r) { var d = asDate(r.dataset.dt); return !!d && d.getTime() < Date.now() + WAIT * 60000; };
  var LATE = "예약시간 " + WAIT + "분 전부터는 예약취소 및 수정이 되지 않습니다.";

  function read() { return { from: dates[0].value.trim().replace(/\D+/g, "-"), to: dates[1].value.trim().replace(/\D+/g, "-"), field: $("[data-field]").value, query: query.value.trim() }; }
  var now = null; /* 마지막으로 조회한 조건 */
  function hits() {
    var q = now.query.toLowerCase();
    return rows().filter(function (r) { var d = r.dataset.dt.slice(0, 10); return d >= now.from && d <= now.to && (!q || title(r).toLowerCase().indexOf(q) >= 0); });
  }
  function stat(k, v) { $('[data-stat="' + k + '"]').textContent = v; }
  function draw() {
    var L = hits(), total = Math.max(1, Math.ceil(L.length / PAGE)), sum = function (k) { return L.reduce(function (a, r) { return a + Number(r.dataset[k] || 0); }, 0); };
    page = Math.min(page, total);
    rows().forEach(function (r) { var i = L.indexOf(r); r.hidden = i < (page - 1) * PAGE || i >= page * PAGE; });
    $("[data-count]").textContent = won(L.length) + "건"; $("[data-list-count]").textContent = "(" + won(L.length) + ")";
    var none = $("[data-none]"); none.dataset.words = none.dataset.words || none.textContent;
    none.hidden = L.length > 0; none.textContent = now.query ? "‘" + now.query + "’ 검색 결과가 없습니다." : none.dataset.words;
    $(".table-wrap", root).hidden = !L.length && window.matchMedia("(max-width: 768px)").matches;
    if (reserve) {
      var all = rows(), live = all.filter(function (r) { return !cancelled(r); }), t = day(new Date());
      stat("wait", won(live.length)); stat("today", won(live.filter(function (r) { return r.dataset.dt.slice(0, 10) === t; }).length)); stat("cancel", won(all.length - live.length));
    } else {
      var n = sum("total"), ok = sum("ok");
      stat("total", won(n)); stat("rate", n ? (ok === n ? "100" : Math.min(99.9, ok / n * 100).toFixed(1)) + "%" : "0%"); stat("fail", won(sum("fail")));
    }
    pages(total);
  }
  /* 페이지 번호는 다섯 개까지 */
  function pages(total) {
    var nav = $("[data-pages]"), first = Math.max(1, Math.min(page - 2, total - 4)); nav.textContent = ""; nav.hidden = total < 2;
    function add(cls, text, to, label) { var b = el("button", "page-btn" + cls, text); b.type = "button"; b.dataset.page = to; if (label) b.setAttribute("aria-label", label); nav.append(b); return b; }
    add(" page-btn--prev", "", page - 1, "이전").disabled = page === 1;
    for (var i = first; i <= Math.min(total, first + 4); i++) if (add("", i, i, i + "페이지") && i === page) nav.lastChild.setAttribute("aria-current", "page");
    add(" page-btn--next", "", page + 1, "다음").disabled = page === total;
  }
  function search() {
    var c = read(), ok = /^\d{4}-\d{2}-\d{2}$/, bad = !ok.test(c.from) || !ok.test(c.to) || c.from > c.to || dates.some(function (d) { return d.getAttribute("aria-invalid") === "true"; });
    if (error("result-date-error", bad, null, !c.from || !c.to ? "조회할 기간을 선택해 주세요." : c.from > c.to ? "종료일은 시작일보다 빠를 수 없습니다." : "날짜를 확인해 주세요.")) { (dates.filter(function (d) { return !d.value || d.getAttribute("aria-invalid"); })[0] || dates[0]).focus(); return; }
    if (emit("search", c)) { now = c; page = 1; close(); draw(); }
  }
  dates.forEach(function (d) { d.addEventListener("input", function () { error("result-date-error", false); }); });
  query.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); if (!e.isComposing) search(); } });
  /* 그 밖의 칸에서 Enter: 바깥 폼이 서버로 가지 않게 막는다(날짜 칸은 조회) */
  root.addEventListener("keydown", function (e) { if (e.key !== "Enter" || e.target.tagName !== "INPUT" || e.defaultPrevented) return; e.preventDefault(); if (dates.indexOf(e.target) >= 0 && !e.isComposing) { e.target.blur(); search(); } });

  /* ───────────── 상세 ───────────── */
  var text = function () { return $("[data-text]"); };
  function put(k, v) { $$('[data-d="' + k + '"]').forEach(function (e) { e.textContent = v; }); }
  function count() { var n = bytes(text().value), b = $("[data-bytes]"); b.textContent = won(n) + " / 2,000 byte"; b.classList.toggle("is-over", n > 2000); }
  function fill(r) {
    var d = r.dataset, n = Number(d.total), p = Number(d.price);
    put("title", title(r)); put("req", d.req || d.dt); put("dt", d.dt); put("kind", d.kind); put("from", d.from); put("when", reserve ? (d.repeat ? "반복예약 (" + d.repeat + ")" : "예약") : "즉시");
    if (reserve) { put("id", "R" + ("00000" + d.id).slice(-6)); put("sum", won(n) + "건"); var s = $('[data-d="state"]'); s.textContent = ""; s.append(badge(el("span"), status(r))); }
    else { put("tmpl", d.tmpl || "-"); put("fallback", d.fallback || "-"); put("sum", won(n) + "건 (단가 " + p.toFixed(1) + "원)"); put("failed", won(d.fail) + "건"); put("pay", won(d.ok * p) + "원"); put("refund", won(d.fail * p) + "원"); }
    text().value = d.message; $("[data-save-title]").value = reserve ? "" : title(r);
    ["result-text-error", "result-save-error"].forEach(function (i) { error(i, false); }); [text(), $("[data-save-title]")].forEach(function (f) { f.removeAttribute("aria-invalid"); }); count();
    $("[data-people-query]").value = "";
    if (reserve) lock(r); else { state(""); ["[data-resend-failed]", "[data-export-failed]"].forEach(function (b) { $(b).disabled = !Number(d.fail); }); }
    people();
  }
  function lock(r) {
    var c = cancelled(r), off = c || late(r); $("[data-locked]").hidden = !off; $("[data-locked-text]").textContent = c ? "전송취소된 예약은 수정할 수 없습니다." : LATE;
    panels.forEach(function (p) { $$("[data-lock]", p).forEach(function (f) { f.disabled = off; }); });
  }
  function mark() {
    rows().forEach(function (r) { var on = r === opened, b = $("[data-detail]", r); r.classList.toggle("is-open", on); if (b) b.setAttribute("aria-expanded", String(on)); });
    main.classList.toggle("is-open", panels.some(function (p) { return !p.hidden; }));
  }
  function open(r, by) {
    if (!emit("detail", { id: r.dataset.id })) return;
    opened = r; opener = by; panels.forEach(function (p) { p.hidden = false; }); mark(); fill(r);
    $("#result-d").focus({ preventScroll: true });
    var top = panels[0].getBoundingClientRect().top; if (top < 0 || top > window.innerHeight * .6) panels[0].scrollIntoView({ block: "start" });
  }
  function close(back) { panels.forEach(function (p) { p.hidden = true; }); opened = null; mark(); if (back && opener && opener.isConnected) { opener.focus({ preventScroll: true }); opener.scrollIntoView({ block: "nearest" }); } }

  /* ───────────── 받는 사람 ───────────── */
  var SAMPLE = [["김민수", "010-2896-1360"], ["이서연", "010-3214-5879"], ["박지훈", "010-7745-1023"], ["최예은", "010-5532-8841"], ["정우성", "010-9087-2210"], ["한지민", "010-4421-7788"], ["윤도현", "010-6610-3357"], ["장하늘", "010-2284-9901"], ["오세훈", "010-8830-4512"]];
  var REASON = ["단말기 전원 꺼짐", "결번", "수신거부", "메시지 저장공간 초과", "일시적 수신 불가"], made = {}, next = 100;
  /* 서버가 채운 줄에서 값을 읽는다 */
  function served(tr) {
    if (tr.person) return tr.person;
    var f = function (k) { return $('[data-edit="' + k + '"]', tr); }, b = $(".badge", tr), t = $("strong", tr), check = $(".checkbox", tr);
    return (tr.person = { id: tr.dataset.person, name: f("name") ? f("name").value : "", phone: f("phone") ? f("phone").value : t ? t.textContent : "", state: b ? b.textContent.trim() : "", reason: "", on: !!check && check.checked, tr: tr });
  }
  /* 미리보기용 견본. 실제로는 서버가 [data-people] 안의 줄을 채운다 */
  function list() {
    if (!preview) return $$("[data-people] tr").map(served);
    var id = opened.dataset.id, d = opened.dataset; if (made[id]) return made[id];
    var n = Math.min(reserve ? 8 : 9, Number(d.total)), bad = Number(d.fail) ? Math.max(1, Math.round(n * d.fail / d.total)) : 0, wait = Number(d.wait) ? Math.max(1, Math.round(n * d.wait / d.total)) : 0;
    return (made[id] = SAMPLE.slice(0, n).map(function (p, i) { var s = i < bad ? "실패" : i < bad + wait ? "전송중" : "성공"; return { id: i + 1, name: p[0], phone: p[1], state: s, reason: s === "실패" ? REASON[(Number(id) + i) % 5] : "" }; }));
  }
  var picked = ""; function state(s) { picked = s; $$("[data-state]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.state === s)); }); }
  function phone(v) { var d = digits(v), m = /^(01[016789])(\d{3,4})(\d{4})$/.exec(d); return m && !/[^\d\s().-]/.test(v.trim()) ? m.slice(1).join("-") : ""; }
  function line(p, i, off) {
    var tr = el("tr"), td = function () { var c = el("td"); tr.append(c); return c; }, who = p.name || "새 수신자", c; tr.dataset.person = p.id;
    if (reserve) {
      c = el("input", "checkbox checkbox--s"); c.type = "checkbox"; c.checked = !!p.on; c.disabled = off; c.setAttribute("aria-label", who + " 선택"); td().append(c);
      [["name", "이름", "이름"], ["phone", "010-0000-0000", "수신번호"]].forEach(function (f) { c = el("input", "input input--s"); c.value = p[f[0]]; c.placeholder = f[1]; c.disabled = off; c.autocomplete = "off"; c.dataset.edit = f[0]; if (f[0] === "phone") { c.inputMode = "tel"; if (p.bad) c.setAttribute("aria-invalid", "true"); } c.setAttribute("aria-label", who + " " + f[2]); td().append(c); });
      c = el("button"); c.type = "button"; c.disabled = off; c.dataset.personDelete = ""; c.setAttribute("aria-label", who + " 삭제"); c.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-trash"/></svg>'; td().append(c);
    } else {
      td().textContent = i + 1; c = td(); c.append(el("strong", "", p.phone), el("small", "", p.name + " · " + (p.state === "전송중" ? "전송중" : "결과수신")));
      td().append(badge(el("span"), p.state)); td().textContent = p.reason || "—";
    }
    return tr;
  }
  function people() {
    if (!opened) return;
    var all = list(), q = $("[data-people-query]").value.trim(), byName = reserve && $("[data-people-field]").value === "name", tb = $("[data-people]"), off = reserve && (cancelled(opened) || late(opened));
    var L = all.filter(function (p) { return (!picked || p.state === picked) && (!q || (byName ? p.name.indexOf(q) >= 0 : digits(q) && digits(p.phone).indexOf(digits(q)) >= 0)); });
    if (preview) { tb.textContent = ""; L.forEach(function (p, i) { tb.append(line(p, i, off)); }); put("people", reserve ? "(" + won(all.length) + "명)" : "(" + won(opened.dataset.total) + ")"); }
    else all.forEach(function (p) { p.tr.hidden = L.indexOf(p) < 0; });
    $("[data-people-none]").hidden = L.length > 0;
    if (reserve) allBox(); else $("[data-people-count]").textContent = "표시 " + won(L.length) + "건 · 전체 " + won(opened.dataset.total) + "건";
  }
  function person(e) { var tr = e.target.closest("[data-person]"); return tr && (preview ? list().filter(function (p) { return String(p.id) === tr.dataset.person; })[0] : served(tr)); }
  function allBox() { var b = $$("[data-people] tr:not([hidden]) .checkbox"), n = b.filter(function (x) { return x.checked; }).length, a = $("[data-people-all]"); a.checked = b.length > 0 && n === b.length; a.indeterminate = n > 0 && n < b.length; }
  var plain = function (p) { return { name: p.name, phone: p.phone }; };
  function drop(L) { if (!emit("people", { id: opened.dataset.id, action: "delete", people: L.map(plain) })) return; made[opened.dataset.id] = list().filter(function (p) { return L.indexOf(p) < 0; }); people(); $("[data-people-query]").focus({ preventScroll: true }); toast("수신자 " + won(L.length) + "명을 삭제했습니다."); }

  root.addEventListener("input", function (e) {
    var t = e.target;
    if (t.matches("[data-text]")) { count(); error("result-text-error", false, t); }
    if (t.matches("[data-save-title]")) error("result-save-error", false, t);
    if (t.matches("[data-people-query]")) people();
  });
  root.addEventListener("change", function (e) {
    var t = e.target, p;
    if (t.matches("[data-people-field]")) people();
    if (!reserve || !opened) return;
    if (t.matches("[data-people-all]")) { $$("[data-people] tr:not([hidden]) .checkbox").forEach(function (b) { b.checked = t.checked; person({ target: b }).on = t.checked; }); allBox(); return; }
    p = person(e); if (!p) return;
    if (t.type === "checkbox") { p.on = t.checked; allBox(); return; }
    if (t.dataset.edit === "phone") { var v = phone(t.value); p.bad = !v; if (v) t.value = v; if (v) t.removeAttribute("aria-invalid"); else { t.setAttribute("aria-invalid", "true"); toast("수신번호 형식을 확인해 주세요.", "danger"); } }
    var before = plain(p); p[t.dataset.edit] = t.value = t.value.trim();
    if (!p.bad && p.phone) emit("people", { id: opened.dataset.id, action: p.fresh ? "add" : "edit", people: [plain(p)], before: p.fresh ? null : before });
    if (!p.bad && p.phone) p.fresh = false;
  });

  /* ───────────── 확인 창 ───────────── */
  var box = document.getElementById("result-confirm"), job = null, words = { title: $(".modal-title", box).textContent, ok: $("[data-confirm-ok]", box).textContent };
  function ask(t, w, ok, fn) { $(".modal-title", box).textContent = t; $("[data-confirm-text]", box).textContent = w; $("[data-confirm-ok]", box).textContent = ok; job = fn; box.showModal(); }
  $("[data-confirm-ok]", box).addEventListener("click", function () { var fn = job; job = null; box.close(); if (fn) fn(); });
  function askCancel(r) {
    if (cancelled(r)) return;
    if (late(r)) { toast(LATE, "warning"); return; }
    ask(words.title, r.dataset.dt + " · " + title(r) + " (" + won(r.dataset.total) + "건)\n예약이 취소되며 되돌릴 수 없습니다.", words.ok, function () {
      if (late(r)) { toast(LATE, "warning"); return; } /* 창을 열어 둔 사이 시간이 지난 경우 */
      if (!emit("cancel", { id: r.dataset.id })) return;
      setCancelled(r); draw(); if (opened === r) { fill(r); $("#result-d").focus({ preventScroll: true }); } else $("[data-detail]", r).focus({ preventScroll: true });
      toast("예약이 취소되었습니다.");
    });
  }
  function setCancelled(r) { var b = $("[data-cancel]", r); badge($(".badge", r), "전송취소"); r.classList.add("is-cancelled"); b.disabled = true; b.textContent = "취소완료"; b.setAttribute("aria-label", title(r) + " 취소완료"); }

  /* ───────────── 예약정보 수정 ───────────── */
  var edit = document.getElementById("reserve-edit"), F = {};
  if (edit) {
    ["title", "date", "time", "from"].forEach(function (k) { F[k] = document.getElementById("re-" + k); });
    F.title.addEventListener("input", function () { error("re-title-error", false, F.title); });
    [F.date, F.time].forEach(function (f) { f.addEventListener("input", function () { error("re-date-error", false, F.date); F.time.removeAttribute("aria-invalid"); }); });
    /* 창이 낮으면 펼친 달력의 「적용」이 가리지 않게 밀어 올린다 */
    edit.addEventListener("click", function (e) { if (e.target.closest(".field-wrap--date")) requestAnimationFrame(function () { var p = $(".date-panel:not([hidden])", edit); if (p) p.scrollIntoView({ block: "nearest" }); }); });
    edit.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.isComposing && !e.defaultPrevented && e.target.tagName === "INPUT") { e.preventDefault(); e.target.blur(); $("[data-edit-ok]", edit).click(); } });
    $("[data-edit-ok]", edit).addEventListener("click", function () {
      var r = opened, t = F.title.value.trim(), d = asDate(F.date.value.replace(/\s*\(.\)/, "").trim() + " " + F.time.value.trim()), typed = F.date.value.trim() && F.time.value.trim();
      var soon = !!d && d.getTime() < Date.now() + WAIT * 60000, noDate = !d || soon || F.date.getAttribute("aria-invalid") === "true";
      error("re-title-error", !t, F.title); error("re-date-error", noDate, F.date, soon ? "지금부터 " + WAIT + "분 뒤부터 예약할 수 있습니다." : typed ? "날짜와 시간을 확인해 주세요." : "예약전송일시를 입력해 주세요.");
      if (!t || noDate) { (t ? F.date : F.title).focus(); return; }
      var v = { id: r.dataset.id, title: t, dt: day(d) + " " + z(d.getHours()) + ":" + z(d.getMinutes()), from: F.from.value };
      if (!emit("update", v)) return;
      r.dataset.dt = v.dt; r.dataset.from = v.from; $(".cell-title", r).textContent = t; $(".c-dt", r).textContent = v.dt; badge($(".badge", r), v.dt.slice(0, 10) === day(new Date()) ? "오늘 발송" : "예약중");
      $("[data-detail]", r).setAttribute("aria-label", t + " 상세보기"); $("[data-cancel]", r).setAttribute("aria-label", t + " 예약취소");
      rows().sort(function (a, b) { return a.dataset.dt < b.dataset.dt ? -1 : 1; }).forEach(function (x) { body.append(x); });
      var L = hits(), i = L.indexOf(r); if (i >= 0) page = Math.floor(i / PAGE) + 1;
      draw(); fill(r); edit.close(); toast(i >= 0 ? "예약정보가 수정되었습니다." : "예약정보가 수정되었습니다. 조회한 기간·검색어와 달라 목록에는 보이지 않습니다.");
    });
  }
  function openEdit() {
    var r = opened, d = asDate(r.dataset.dt), f = r.dataset.from; if (late(r) || cancelled(r)) { lock(r); return; }
    F.title.value = title(r); F.date.value = day(d) + " (" + "일월화수목금토"[d.getDay()] + ")"; F.time.value = r.dataset.dt.slice(11);
    if (!Array.prototype.some.call(F.from.options, function (o) { return o.value === f; })) F.from.append(new Option(f, f)); F.from.value = f;
    error("re-title-error", false, F.title); error("re-date-error", false, F.date); edit.showModal(); F.title.focus();
  }

  /* ───────────── 누르기 ───────────── */
  root.addEventListener("click", function (e) {
    var b = e.target.closest("button, a.page-btn"), r = b && b.closest("[data-rows] tr"), id = opened && opened.dataset.id, has = function (k) { return b.hasAttribute("data-" + k); }, t, v;
    if (!b || b.disabled) return;
    if (has("search")) return search();
    if (b.classList.contains("page-btn")) { if (emit("page", { page: Number(b.dataset.page) })) { page = Number(b.dataset.page); draw(); mark(); ($("[data-pages] [aria-current]") || b).focus({ preventScroll: true }); $("[data-list]").scrollIntoView({ block: "nearest" }); } return; }
    if (has("detail")) { if (r === opened) close(true); else open(r, b); return; }
    if (has("close")) return close(true);
    if (b.closest("[data-panel]") && !opened) return; /* 어느 줄의 상세인지 모르면 아무것도 하지 않는다(위 「서버가 상세를…」 참고) */
    if (has("export")) { v = now || read(); if (emit("export", v)) { download(root.dataset.result.replace(/ /g, "_") + ".csv", [["발송일시", "종류", "메시지제목", "수신", "성공", "실패", "성공률", "상태"]].concat(hits().map(function (x) { return $$("td", x).slice(0, 8).map(function (c) { return c.textContent.trim(); }); }))); toast("전송결과를 내려받았습니다."); } return; }
    if (has("cancel")) return askCancel(r || opened);
    if (has("edit")) return openEdit();
    if (has("state")) { state(b.dataset.state); return people(); }
    if (has("delete")) return ask(words.title, "‘" + title(opened) + "’ 발송 문자를 목록에서 삭제할까요?", words.ok, function () { if (emit("delete", { id: id })) { var x = opened; close(); x.remove(); draw(); query.focus({ preventScroll: true }); toast("발송 문자를 삭제했습니다."); } });
    if (has("update-text") || has("save")) {
      t = text(); v = t.value; var n = bytes(v), s = $("[data-save-title]"), name = s.value.trim(), noName = has("save") && !name;
      error("result-save-error", noName, s);
      if (error("result-text-error", !v.trim() || n > 2000, t, n > 2000 ? "2,000byte까지 입력할 수 있습니다." : "메시지 내용을 입력해 주세요.")) { t.focus(); return; }
      if (noName) { s.focus(); return; }
      if (has("save")) { if (emit("save", { title: name, text: v })) { if (reserve) s.value = ""; toast("‘" + name + "’ 제목으로 문자가 저장되었습니다."); } }
      else if (late(opened)) lock(opened); else if (emit("text", { id: id, text: v })) { opened.dataset.message = v; toast("문자 내용이 수정되었습니다."); }
      return;
    }
    if (has("resend")) { if (emit("resend", { id: id, title: title(opened), text: text().value })) location.href = sendPage(); return; }
    if (has("resend-failed")) { if (emit("resend-failed", { id: id })) location.href = sendPage() + "#to=" + failed().map(function (p) { return digits(p.phone); }).join(","); return; }
    if (has("export-failed")) { if (emit("export-failed", { id: id })) { download("실패건_" + title(opened).replace(/[\\/:*?"<>|\s]+/g, "_") + ".csv", [["이름", "수신번호", "결과", "미수신사유"]].concat(failed().map(function (p) { return [p.name, p.phone, p.state, p.reason]; }))); toast("실패 건을 내려받았습니다."); } return; }
    if (has("people-add") && !preview) { v = line({ id: "", name: "", phone: "" }, 0, false); v.person = { id: "", name: "", phone: "", fresh: true, tr: v }; $("[data-people]").prepend(v); people(); $(".input", v).focus(); return; }
    if (has("people-add")) { $("[data-people-query]").value = ""; list().unshift({ id: next++, name: "", phone: "", fresh: true }); people(); $("[data-people] .input").focus({ preventScroll: true }); $(".result-people").scrollTop = 0; return; }
    if (has("people-delete")) { v = list().filter(function (p) { return p.on; }); if (!v.length) { toast("삭제할 수신자를 선택해 주세요.", "warning"); return; } ask("수신자 삭제", "선택한 " + won(v.length) + "명을 삭제할까요?", "삭제", function () { drop(v); }); return; }
    if (has("person-delete")) { v = person(e); if (v.fresh && !preview) { v.tr.remove(); people(); $("[data-people-add]").focus(); } else if (v.fresh) { made[id] = list().filter(function (p) { return p !== v; }); people(); $("[data-people-add]").focus(); } else ask("수신자 삭제", (v.name || v.phone) + " 님을 이 예약에서 삭제할까요?", "삭제", function () { drop([v]); }); }
  });
  var sendPage = function () { return opened.dataset.kind === "광고 문자" ? "send-ad.html" : "send.html"; }, failed = function () { return list().filter(function (p) { return p.state === "실패"; }); };

  /* ───────────── 시작 ───────────── */
  if (preview) { /* 견본 날짜를 오늘에 맞춰 옮긴다 */
    var base = root.dataset.preview.split("-"), t0 = new Date(), gap = Math.round((Date.UTC(t0.getFullYear(), t0.getMonth(), t0.getDate()) - Date.UTC(base[0], base[1] - 1, base[2])) / 864e5);
    var move = function (s) { return new Date(Date.parse(s.slice(0, 10)) + gap * 864e5).toISOString().slice(0, 10) + s.slice(10); };
    rows().forEach(function (r) { r.dataset.dt = move(r.dataset.dt); if (r.dataset.req) r.dataset.req = move(r.dataset.req); $(".c-dt", r).textContent = r.dataset.dt; });
    if (key === "none") rows().forEach(function (r) { r.remove(); });
  }
  if (!dates[0].value && !dates[1].value) { var on = $('[data-period][aria-pressed="true"]'); if (on) on.click(); } /* 서버가 날짜를 안 채웠으면 눌려 있는 기간으로 */
  if (preview) {
    now = read(); draw();
    var second = $$("[data-detail]")[1];
    if (/^(detail|delete|edit)$/.test(key)) { second.click(); if (key !== "detail") $("[data-panel] [data-" + key + "]").click(); }
    if (key === "cancel" || key === "cancelled") { $$("[data-rows] [data-cancel]")[1].click(); if (key === "cancelled") { $("[data-confirm-ok]", box).click(); second.click(); } }
  } else { opened = $("tr.is-open", body); opener = opened && $("[data-detail]", opened); mark(); if (opened) { count(); if (reserve) lock(opened); people(); } } /* 서버가 상세를 채워서 돌려준 경우 */
})();
