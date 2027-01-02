/* 요금 충전 화면 — charge · usage · invoice · cash-receipt · deposit-wait · deposit-confirm. 모양은 styles/pages/pay.css
 *
 * 서버가 할 일은 바깥 [data-pay]에서 이벤트로 알린다(detail에 값). data-preview가 있으면 서버 없이 화면만 바뀐다.
 *   pay:search   { list, from, to }                        기간(월) 조회. list는 usage · cash · confirm · wait
 *   pay:issue    { method, bank, amount, total, name }     가상계좌 발급
 *   pay:pay      { method, amount, total, … }              카드 · 휴대폰 · 계좌이체 → 기존 결제창 호출
 *   pay:account  { action: issue | main | sms, bank }      전용계좌 발급 · 대표설정 · 계좌번호 문자
 *   pay:receipt  { id, month, kind, phone, rrn }           현금영수증 신청
 *   pay:print    { type: confirm | wait, id }              인쇄. 기존 인쇄 팝업을 쓰려면 preventDefault() 하고 연다
 *   pay:chat     {}                                        채팅 상담
 * 화면의 금액 계산(부가세 10%)과 검사는 안내용이다. 금액·계좌 수·권한은 서버에서 반드시 다시 확인한다. */
(function () {
  "use strict";
  var root = document.querySelector("[data-pay]");
  if (!root) return;
  var $ = function (s, r) { return (r || root).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || root).querySelectorAll(s)); };
  var byId = function (id) { return document.getElementById(id); };
  var preview = root.hasAttribute("data-preview"), key = preview ? location.hash.slice(1) : "";
  var won = function (n) { return Number(n).toLocaleString("ko-KR"); }, digits = function (v) { return v.replace(/\D/g, ""); };
  function send(name, detail) { return root.dispatchEvent(new CustomEvent("pay:" + name, { bubbles: true, cancelable: true, detail: detail || {} })); }
  function emit(name, detail) { return send(name, detail) && preview; }
  function error(field, on) { var p = byId(field.getAttribute("aria-describedby")); p.hidden = !on; if (on) field.setAttribute("aria-invalid", "true"); else field.removeAttribute("aria-invalid"); return on; }
  var toastTimer;
  function toast(words, tone) {
    var t = document.querySelector(".pay-toast");
    if (!t) { t = document.createElement("div"); t.setAttribute("role", "status"); document.body.append(t); }
    t.className = "toast pay-toast toast--" + (tone || "success"); t.textContent = words; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; }, 3500);
  }
  root.addEventListener("click", function (e) { if (e.target.closest("[data-chat]") && emit("chat")) toast("채팅 상담 창을 연결할 자리입니다.", "info"); });
  /* 입력 칸에서 Enter: 바깥 폼이 서버로 가지 않게 막는다 */
  root.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target.tagName === "INPUT") e.preventDefault(); });

  /* ───────────── 기간(월) 목록 ───────────── */
  $$("[data-list]").forEach(function (box) {
    var from = $('[data-month="from"]', box), to = $('[data-month="to"]', box), none = $("[data-none]", box), count = $("[data-count]", box);
    var months = Array.prototype.map.call(to.options, function (o) { return o.value; }).sort(); /* 서버가 넣은, 조회할 수 있는 달 */
    /* 시작 월은 종료 월보다 늦을 수 없다 */
    function limit() { Array.prototype.forEach.call(from.options, function (o) { o.disabled = o.value > to.value; }); Array.prototype.forEach.call(to.options, function (o) { o.disabled = o.value < from.value; }); }
    function press(b) { $$("[data-months]", box).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); }
    function pick(b) { to.value = months[months.length - 1]; from.value = months[Math.max(0, months.length - b.dataset.months)]; limit(); press(b); }
    function draw(empty) {
      var n = 0;
      $$("[data-rows] tr", box).forEach(function (r) { var on = !empty && r.dataset.ym >= from.value && r.dataset.ym <= to.value; r.hidden = !on; if (on) n++; });
      count.textContent = won(n) + count.dataset.count; none.hidden = n > 0;
    }
    function search() { if (emit("search", { list: box.dataset.list, from: from.value, to: to.value })) draw(); }
    [from, to].forEach(function (s) { s.addEventListener("change", function () { limit(); press(null); }); });
    box.addEventListener("click", function (e) { var b = e.target.closest("[data-months]"); if (b) pick(b); else if (e.target.closest("[data-search]")) search(); });
    limit();
    if (key === "year") { pick($('[data-months="12"]', box)); draw(); } else if (key === "none") draw(true);
  });

  /* ───────────── 탭 (계산서 안내) ───────────── */
  var tabs = $$("[data-tab]");
  function show(t, focus) {
    tabs.forEach(function (x) { x.setAttribute("aria-selected", String(x === t)); x.tabIndex = x === t ? 0 : -1; });
    $$("[data-tab-panel]").forEach(function (p) { p.hidden = p.dataset.tabPanel !== t.dataset.tab; });
    if (focus) t.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { show(t); });
    t.addEventListener("keydown", function (e) {
      var to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to != null) { e.preventDefault(); show(tabs[(to + tabs.length) % tabs.length], true); }
    });
    if (t.dataset.tab === key) show(t);
  });

  /* ───────────── 입금확인증 · 입금정보 창 ───────────── */
  function put(dialog, k, v) { $$('[data-d="' + k + '"]', dialog).forEach(function (e) { e.textContent = v; }); }
  root.addEventListener("click", function (e) {
    var b = e.target.closest("[data-paper]"); if (!b) return;
    var d = b.closest("tr").dataset, box = byId("paper-" + b.dataset.paper);
    Object.keys(d).forEach(function (k) { put(box, k, k === "amount" ? won(d[k]) + "원" : d[k]); });
    box.dataset.row = d.id; box.showModal(); $(".modal-body", box).scrollTop = 0;
  });
  ["confirm", "wait"].forEach(function (type) {
    var box = byId("paper-" + type);
    if (box) $("[data-print]", box).addEventListener("click", function () { if (send("print", { type: type, id: box.dataset.row })) window.print(); });
  });

  /* ───────────── 현금영수증 신청 ───────────── */
  var cash = byId("cash-form"), row = null;
  if (cash) {
    var phone = byId("cash-phone"), rrn = byId("cash-rrn"), kinds = $$('[name="cash-kind"]', cash), kindError = function (on) { byId("cash-kind-error").hidden = !on; kinds.forEach(function (k) { if (on) k.setAttribute("aria-invalid", "true"); else k.removeAttribute("aria-invalid"); }); return on; };
    var month = function (r) { return $(".cell-title", r).textContent; };
    var done = function (r) {
      var b = $(".badge", r), a = $("[data-apply]", r);
      b.className = "badge badge--success"; b.textContent = "신청완료";
      a.className = "btn btn--primary btn--xs"; a.removeAttribute("data-apply"); a.setAttribute("data-receipt", ""); a.setAttribute("aria-label", month(r) + " 현금영수증 출력"); $("span", a).textContent = "현금영수증 출력"; $("use", a).setAttribute("href", "#i-download");
    };
    root.addEventListener("click", function (e) {
      if (e.target.closest("[data-receipt]")) { byId("cash-print").showModal(); return; }
      var b = e.target.closest("[data-apply]"); if (!b) return;
      row = b.closest("tr"); put(cash, "month", month(row)); put(cash, "amount", won(row.dataset.amount) + "원");
      kinds.forEach(function (k) { k.checked = false; }); phone.value = phone.dataset.default; rrn.value = ""; kindError(false); error(phone, false); error(rrn, false);
      cash.showModal(); $(".modal-body", cash).scrollTop = 0;
    });
    var apply = function () {
      var kind = kinds.filter(function (k) { return k.checked; })[0], first = null;
      if (kindError(!kind)) first = kinds[0];
      if (error(phone, !/^01\d{8,9}$/.test(digits(phone.value)))) first = first || phone;
      if (error(rrn, rrn.value.trim() !== "" && digits(rrn.value).length !== 13)) first = first || rrn;
      if (first) { first.focus(); return; }
      if (!emit("receipt", { id: row.dataset.id, month: row.dataset.ym, kind: kind.value, phone: digits(phone.value), rrn: digits(rrn.value) })) return;
      cash.close(); done(row); $("button", row).focus(); toast(month(row) + " 현금영수증(" + kind.value + ") 신청이 정상적으로 처리되었습니다.");
    };
    $("[data-apply-ok]", cash).addEventListener("click", apply);
    cash.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target.tagName === "INPUT") { e.preventDefault(); if (!e.isComposing) apply(); } });
    kinds.forEach(function (k) { k.addEventListener("change", function () { kindError(false); }); });
    phone.addEventListener("input", function () { error(phone, false); });
    rrn.addEventListener("input", function (e) { error(rrn, false); var v = digits(rrn.value).slice(0, 13); if (rrn.selectionEnd === rrn.value.length && !/^delete/.test(e.inputType || "")) rrn.value = v.length > 6 ? v.slice(0, 6) + "-" + v.slice(6) : v; });
    if (key === "apply") $("tr:not([hidden]) [data-apply]").click();
    if (key === "applied" || key === "print") { done($("[data-rows] tr")); if (key === "print") byId("cash-print").showModal(); }
  }
  if (key === "paper") $("tr:not([hidden]) [data-paper]").click();

  /* ───────────── 요금 충전 ───────────── */
  var methods = $$('[name="pay-method"]'); if (!methods.length) return;
  var amount = 20000, now = "", box = $("[data-panels]");
  var panel = function () { return $('[data-method="' + now + '"]', box); };
  var total = function () { return Math.round(amount * 1.1); };
  /* 금액은 결제수단을 바꿔도 이어진다. 그 수단에 없는 금액이면 20,000원으로 */
  function setAmount(v) {
    amount = v; var chips = $$('[type="radio"]', panel()), c = chips.filter(function (x) { return Number(x.value) === v; })[0];
    if (!chips.length) return;
    if (!c) { setAmount(20000); return; }
    c.checked = true; var more = c.closest("details"); if (more) more.open = true;
    $("[data-total]", panel()).textContent = won(total());
  }
  function choose(name) {
    now = name;
    $$("[data-method]", box).forEach(function (p) { p.hidden = p.dataset.method !== now; });
    $$("[data-tip]").forEach(function (t) { t.hidden = t.dataset.tip.split(" ").indexOf(now) < 0; });
    setAmount(amount);
  }
  methods.forEach(function (m) { m.addEventListener("change", function () { choose(m.value); if (box.getBoundingClientRect().top > window.innerHeight * .75) box.scrollIntoView({ block: "start", behavior: "smooth" }); }); });
  box.addEventListener("change", function (e) { if (/^amount-/.test(e.target.name)) setAmount(Number(e.target.value)); });
  box.addEventListener("input", function (e) { if (e.target.hasAttribute("data-need")) error(e.target, false); });
  function values() {
    var bad = $$("[data-need]", panel()).filter(function (f) { var v = f.value.trim(); return error(f, !v || (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) || (f.type === "tel" && !/^01\d{8,9}$/.test(digits(v)))); });
    if (bad.length) { bad[0].focus(); return null; }
    var o = { method: now, amount: amount, total: total() }; $$("select, [data-need]", panel()).forEach(function (f) { o[f.id.split("-")[1]] = f.value.trim(); }); return o;
  }
  var issued = byId("pay-issued");
  function issue() {
    var o = values(); if (!o || !emit("issue", o)) return;
    ["bank", "name"].forEach(function (k) { $('[data-issued="' + k + '"]', issued).textContent = o[k]; }); $('[data-issued="amount"]', issued).textContent = won(o.total) + "원";
    issued.showModal();
  }
  box.addEventListener("click", function (e) {
    if (e.target.closest("[data-pay-issue]")) { issue(); return; }
    if (e.target.closest("[data-pay-pay]")) { var o = values(); if (o && emit("pay", o)) toast("결제창을 연결할 자리입니다. (결제금액 " + won(o.total) + "원)", "info"); return; }
    var b = e.target.closest("[data-account-act]"); if (b) account(b);
  });
  $("[data-copy]", issued).addEventListener("click", function () {
    var n = $('[data-issued="account"]', issued).textContent, ok = function () { var b = $("[data-copy]", issued); b.textContent = "복사했습니다"; setTimeout(function () { b.textContent = "계좌번호 복사"; }, 2000); };
    function old() { var t = document.createElement("textarea"); t.value = n; issued.append(t); t.select(); var done = document.execCommand("copy"); t.remove(); if (done) ok(); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(n).then(ok, old); else old();
  });

  /* 전용계좌 */
  var banks = $(".pay-banks");
  function full() { var n = $$("li[data-account]", banks).length >= Number(banks.dataset.max); $$('[data-account-act="issue"]', banks).forEach(function (b) { b.disabled = n; }); }
  function account(b) {
    var act = b.dataset.accountAct, li = act === "sms-main" ? $("li.is-main", banks) : b.closest("li"), name = li.dataset.bank;
    if (act === "main" && li.classList.contains("is-main")) { toast("이미 대표계좌로 설정되어 있습니다.", "info"); return; }
    if (!emit("account", { action: act.split("-")[0], bank: name })) return;
    if (act === "issue") {
      li.dataset.account = "발급완료"; $("[data-account-text]", li).textContent = "발급완료"; /* 실제 번호는 서버가 알려 준다 */
      $$("button", li).forEach(function (x) { x.hidden = x === b; }); $('[data-account-act="main"]', li).focus(); full(); toast(name + " 전용계좌가 발급되었습니다.");
    } else if (act === "main") {
      $$("li", banks).forEach(function (x) { x.classList.toggle("is-main", x === li); });
      $("[data-main-account]").textContent = name + " " + li.dataset.account; $("[data-main-note]").hidden = true; toast(name + " 계좌를 대표계좌로 설정했습니다.");
    } else toast(name + " 계좌번호를 문자로 발송했습니다.");
  }
  full();

  var start = key === "issued" ? "virtual" : key, on = methods.filter(function (m) { return m.value === start || (!start && m.checked); })[0];
  if (on) { on.checked = true; choose(on.value); if (key === "issued") issue(); }
})();
