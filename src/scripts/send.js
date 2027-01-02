/* 문자 발송 화면(D-2 일반 · D-3 광고) — HTML은 pages/send.html, 모양은 styles/pages/send.css. modal.js · date-picker.js · file-upload.js 다음에 불러온다.
 *
 * <div class="send" data-send="normal|ad" data-rate-sms="15" data-rate-lms="36" data-rate-mms="100" data-preview>
 *   data-rate-*   고객별 건당 요금(서버 값)
 *   data-preview  서버 없이 보는 미리보기. 서버에 붙일 때 지운다 → 검사를 통과한 「바로 발송」 버튼이 그대로 서버로 간다(postback).
 *
 * 서버가 할 일은 이벤트로 알린다(.send에서 받는다. detail에 값이 들어 있다):
 *   send:submit(보내기 직전. preventDefault하면 멈춘다) · send:test(phone) · send:check(phones) · send:save(kind: draft|template|card, title, text, type)
 *   · send:delete(box, title, text) · send:update(저장문자 수정: 바꾼 title, text) · send:excel(파일은 [data-excel-file] 안에 있다)
 * 받는 번호는 [data-send-value="phones"]에 쉼표로 이어 넣는다. 올린 이미지는 [data-image-file] 안에 그대로 들어 있다.
 * 문자 종류·즉시/예약·문자함 그림 주소도 [data-send-value="type|when|images"]에 들어간다.
 * 여기의 검사·byte 계산은 안내용이다. 번호 형식·수신거부·광고 필수 문구·예약 시간·요금은 서버에서 반드시 다시 확인한다. */
(function () {
  "use strict";
  var root = document.querySelector(".send[data-send]");
  if (!root) return;
  var $ = function (s, r) { return (r || root).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || root).querySelectorAll(s)); };
  var ad = root.dataset.send === "ad", preview = root.hasAttribute("data-preview");
  var LIMIT = { SMS: 90, LMS: 2000, MMS: 2000 }, MAX_IMAGES = 3;
  var HINT = { SMS: "90byte 초과 시 LMS로 자동 전환", LMS: "장문 최대 2,000byte (한글 약 1,000자)", MMS: "이미지 첨부 가능 · 최대 300KB" };
  var text = $("[data-send-text]"), titleInput = $("[data-send-title]"), phone = $("[data-send-phone]");
  var people = [], images = [], manual = null, type = null, reserve = false;
  var won = function (n) { return n.toLocaleString("ko-KR"); };
  var press = function (list, on) { list.forEach(function (b) { b.setAttribute("aria-pressed", String(on(b))); }); };
  /* 한글·기호는 2byte, 영문·숫자는 1byte. 줄바꿈은 1byte */
  var bytes = function (s) { var n = 0; for (var c of s.replace(/\r\n/g, "\n")) n += c.codePointAt(0) > 127 ? 2 : 1; return n; };
  var cut = function (s, max) { var n = 0, o = ""; for (var c of s) { n += c.codePointAt(0) > 127 ? 2 : 1; if (n > max) break; o += c; } return o; };

  function emit(name, detail) { sync(); return root.dispatchEvent(new CustomEvent("send:" + name, { bubbles: true, cancelable: true, detail: detail || {} })); }
  /* 서버로 갈 숨은 칸: 문자 종류 · 즉시/예약 · 문자함에서 가져온 그림 주소 */
  function sync() {
    $('[data-send-value="type"]').value = type; $('[data-send-value="when"]').value = reserve ? "reserve" : "now";
    $('[data-send-value="images"]').value = images.filter(function (i) { return !i.file; }).map(function (i) { return i.url; }).join(",");
  }
  function error(id, on, field, words) {
    var p = document.getElementById(id); if (!p) return;
    if (words) p.lastChild.textContent = words;
    p.hidden = !on;
    if (field) { if (on) field.setAttribute("aria-invalid", "true"); else field.removeAttribute("aria-invalid"); }
  }
  var toastTimer;
  function toast(words) {
    var t = document.querySelector(".send-toast");
    if (!t) { t = document.createElement("div"); t.className = "toast toast--success send-toast"; t.setAttribute("role", "status"); document.body.append(t); }
    t.textContent = words; t.hidden = false; t.style.display = "";
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; t.style.display = "none"; }, 3000);
  }

  /* ── 받는 사람 ── */
  function format(v) {
    var d = v.replace(/\D/g, "");
    if (/^02\d{7,8}$/.test(d)) return d.replace(/^(02)(\d+)(\d{4})$/, "$1-$2-$3");
    if (/^0\d{9,10}$/.test(d)) return d.replace(/^(\d{3})(\d+)(\d{4})$/, "$1-$2-$3");
    return "";
  }
  /* 여러 번호를 한 번에 붙여 넣어도 된다(줄바꿈·쉼표·탭으로 나뉜 목록) */
  function readPhones(v) {
    var good = [], bad = [];
    v.split(/[\n\r,;\t]+/).forEach(function (s) { s = s.trim(); if (!s) return; var f = format(s); if (f && !/[^\d\s().-]/.test(s)) good.push(f); else bad.push(s); });
    return { good: good, bad: bad };
  }
  function addPeople(list) {
    var seen = new Set(people.map(function (p) { return p.phone; })), n = 0;
    list.forEach(function (p) { if (!seen.has(p.phone)) { seen.add(p.phone); people.push(p); n++; } });
    drawPeople(); return n;
  }
  function addTyped() {
    if (!phone.value.trim()) { phone.focus(); return; }
    var r = readPhones(phone.value);
    addPeople(r.good.map(function (p) { return { name: "직접입력", phone: p }; }));
    phone.value = r.bad.join(", ");
    error("send-phone-error", r.bad.length, phone);
    phone.focus();
  }
  function drawPeople() {
    var ul = $("[data-to-list]"), n = people.length, show = 100;
    ul.textContent = "";
    people.slice(0, show).forEach(function (p) {
      var li = document.createElement("li"), b = document.createElement("strong"), s = document.createElement("span"), x = document.createElement("button");
      b.textContent = p.name; s.textContent = p.phone; x.type = "button"; x.textContent = "×"; x.dataset.phone = p.phone; x.setAttribute("aria-label", p.name + " " + p.phone + " 빼기");
      li.append(b, s, x); ul.append(li);
    });
    if (n > show) { var m = document.createElement("li"); m.className = "to-more"; m.textContent = "외 " + won(n - show) + "명"; ul.append(m); }
    $("[data-to-box]").hidden = !n;
    $("[data-to-count]").textContent = "받는 사람 " + won(n) + "명";
    var h = $("[data-head-count]"); h.hidden = !n; h.textContent = won(n) + "명";
    $('[data-send-value="phones"]').value = people.map(function (p) { return p.phone; }).join(",");
    draw();
  }
  $("[data-send-add]").addEventListener("click", addTyped);
  phone.addEventListener("input", function () { error("send-phone-error", false, phone); });
  phone.addEventListener("paste", function (e) {
    var t = (e.clipboardData && e.clipboardData.getData("text")) || "";
    if (!/[\n\t,;]/.test(t.trim())) return;
    e.preventDefault(); phone.value = t.trim().replace(/[\n\r\t]+/g, ", "); addTyped();
  });
  $("[data-to-list]").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var all = $$("[data-to-list] button"), i = all.indexOf(b);
    people = people.filter(function (p) { return p.phone !== b.dataset.phone; }); drawPeople();
    all = $$("[data-to-list] button"); (all[Math.min(i, all.length - 1)] || phone).focus();
  });
  $("[data-to-clear]").addEventListener("click", function () { people = []; drawPeople(); phone.focus(); });
  $("[data-send-check]").addEventListener("click", function () {
    if (!people.length) { needPeople(); return; }
    if (emit("check", { phones: people.map(function (p) { return p.phone; }) }) && preview) toast("받는 사람 " + won(people.length) + "명을 확인했습니다. (미리보기)");
  });
  function needPeople() { document.getElementById("send-empty").showModal(); }

  /* ── 주소록 · 엑셀 칸 ── */
  var panels = $$("[data-panel]");
  function openPanel(id) { panels.forEach(function (b) { var on = b.dataset.panel === id; b.setAttribute("aria-expanded", String(on)); document.getElementById(b.dataset.panel).hidden = !on; }); }
  panels.forEach(function (b) { b.addEventListener("click", function () { openPanel(b.getAttribute("aria-expanded") === "true" ? "" : b.dataset.panel); }); });
  var addrList = $("[data-addr-list]"), addrQuery = $("[data-addr-query]"), group = "";
  var boxes = function (shown) { return $$("input[type=checkbox]", addrList).filter(function (c) { return !shown || !c.closest("li").hidden; }); };
  function drawAddr() {
    var q = addrQuery.value.trim(), qd = q.replace(/\D/g, ""), all = boxes(), on = 0, shown = 0;
    all.forEach(function (c) {
      var li = c.closest("li"), ok = (!group || li.dataset.group === group) && (!q || c.dataset.name.indexOf(q) >= 0 || c.value.indexOf(q) >= 0 || (qd.length > 4 && qd === q && c.value.replace(/\D/g, "").indexOf(qd) >= 0));
      li.hidden = !ok; if (ok) shown++; if (c.checked) on++;
    });
    $("[data-addr-empty]").hidden = shown > 0;
    $("[data-addr-count]").textContent = on + "/" + all.length + " 선택";
    $("[data-addr-add]").disabled = !on;
  }
  addrList.addEventListener("change", drawAddr);
  addrQuery.addEventListener("input", drawAddr);
  $$("[data-addr-group]").forEach(function (b, i, all) { b.addEventListener("click", function () { group = b.dataset.addrGroup; press(all, function (x) { return x === b; }); drawAddr(); }); });
  $("[data-addr-all]").addEventListener("click", function () { boxes(true).forEach(function (c) { c.checked = true; }); drawAddr(); });
  $("[data-addr-none]").addEventListener("click", function () { boxes(true).forEach(function (c) { c.checked = false; }); drawAddr(); });
  function closeAddr() { boxes().forEach(function (c) { c.checked = false; }); drawAddr(); openPanel(""); panels[0].focus(); }
  $("[data-addr-close]").addEventListener("click", closeAddr);
  $("[data-addr-add]").addEventListener("click", function () {
    addPeople(boxes().filter(function (c) { return c.checked; }).map(function (c) { return { name: c.dataset.name, phone: c.value }; }));
    closeAddr();
  });
  var excel = $("[data-excel-apply]"), excelFile = $("[data-excel-file]");
  root.addEventListener("file-upload:change", function () { excel.disabled = !excelFile.files.length; });
  excel.addEventListener("click", function () { if (emit("excel", { file: excelFile.files[0] }) && preview) toast("엑셀 파일은 서버에 연결한 뒤 읽을 수 있습니다. (미리보기)"); });

  /* ── 메시지 ── */
  function toggleOn(k) { var t = $('[data-send-toggle="' + k + '"]'); return !!t && t.checked; }
  var unsub = document.getElementById("send-unsub"), link = document.getElementById("send-link");
  /* 광고 문자는 (광고) 표시와 080 번호가 저절로 붙는다 → 미리보기와 byte에도 넣어서 센다 */
  function full() {
    var t = text.value;
    if (!ad || !t.trim()) return t;
    if (toggleOn("ad") && !/^\s*\(광고\)/.test(t)) t = "(광고) " + t;
    if (toggleOn("unsub") && unsub.value.trim() && t.indexOf(unsub.value.trim()) < 0) t += "\n\n무료수신거부 " + unsub.value.trim();
    return t;
  }
  function draw() {
    var t = full(), n = bytes(t), next = images.length ? "MMS" : manual === "MMS" ? "MMS" : n > LIMIT.SMS ? "LMS" : manual || (ad ? "LMS" : "SMS");
    var changed = next !== type; type = next;
    var isManual = !images.length && manual === type;
    if (manual && !isManual && !images.length) manual = null; /* 90byte를 넘겨 저절로 바뀐 경우 */
    $$("[data-type]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.type === type)); b.disabled = !!images.length && b.dataset.type !== "MMS"; });
    var auto = $("[data-type-auto]"); auto.hidden = isManual;
    $("[data-type-reset]").hidden = !isManual;
    $("[data-type-tag]").textContent = type;
    $("[data-type-hint]").textContent = HINT[type];
    var b = $("[data-byte]"); b.textContent = won(n) + " / " + won(LIMIT[type]) + " byte · " + won(Array.from(t).length) + "자"; b.classList.toggle("is-over", n > LIMIT[type]);

    var bubble = $("[data-preview-bubble]"), p = $("[data-preview-text]"), empty = !t.trim() && !images.length;
    bubble.classList.toggle("is-empty", empty);
    p.textContent = empty ? "메시지를 입력하면\n미리보기가 표시됩니다" : t; p.hidden = !empty && !t.trim();

    var rate = +root.dataset["rate" + type[0] + type.slice(1).toLowerCase()] || 0, count = people.length;
    $('[data-sum="count"]').textContent = won(count) + "명";
    $('[data-sum="rate"]').textContent = won(rate) + "원";
    $('[data-sum="cost"]').textContent = won(Math.round(rate * count)) + "원";
    var ready = count && text.value.trim();
    $("[data-send-hint]").textContent = !count ? "받는 사람을 추가하세요" : !text.value.trim() ? "메시지를 입력하세요" : "";
    $$("[data-send-submit], [data-send-test]").forEach(function (x) { x.classList.toggle("is-idle", !ready); });
    $("[data-submit-text]").textContent = reserve ? "예약 발송" : "바로 발송";
    $("[data-image-list]").hidden = type !== "MMS"; /* 멀티 탭에서만 이미지 칸이 보인다 */
    if (changed && !libType) drawLib();
  }
  $$("[data-type]").forEach(function (b) { b.addEventListener("click", function () { manual = manual === b.dataset.type ? null : b.dataset.type; draw(); }); });
  $("[data-type-reset]").addEventListener("click", function () { manual = null; draw(); $('[data-type="' + type + '"]').focus(); });

  /* 2,000byte를 넘으면 넘은 만큼 자른다. 한글을 조합하는 중에는 건드리지 않는다 */
  function trim() {
    var over = bytes(full()) - LIMIT.LMS, at;
    if (over > 0) { at = text.selectionStart; text.value = cut(text.value, bytes(text.value) - over); text.selectionStart = text.selectionEnd = Math.min(at, text.value.length); }
    error("send-text-error", over > 0, null, "2,000byte까지 쓸 수 있어 넘은 글자는 지웠습니다.");
    text.removeAttribute("aria-invalid");
  }
  text.addEventListener("input", function (e) { if (!e.isComposing) trim(); draw(); });
  text.addEventListener("compositionend", function () { trim(); draw(); });
  function insert(s) {
    var a = text.selectionStart, b = text.selectionEnd;
    text.value = text.value.slice(0, a) + s + text.value.slice(b);
    text.focus(); text.selectionStart = text.selectionEnd = a + s.length;
    trim(); draw();
  }
  function fill(title, body) { text.value = body; if (title != null) titleInput.value = title; trim(); draw(); }

  /* 템플릿 · 최근발송 목록 */
  var pops = $$("[data-pop]");
  function pop(btn, focus) {
    pops.forEach(function (b) { var on = b === btn; b.setAttribute("aria-expanded", String(on)); document.getElementById(b.dataset.pop).hidden = !on; });
    if (btn && focus) { var f = $("button", document.getElementById(btn.dataset.pop)); if (f) f.focus(); }
  }
  pops.forEach(function (b) {
    var list = document.getElementById(b.dataset.pop);
    b.addEventListener("click", function () { pop(b.getAttribute("aria-expanded") === "true" ? null : b, true); });
    list.addEventListener("click", function (e) { var i = e.target.closest(".pop-item"); if (!i) return; fill(i.dataset.fillTitle || null, i.dataset.fill); pop(null); text.focus(); });
    list.addEventListener("keydown", function (e) {
      var all = $$(".pop-item", list), at = all.indexOf(document.activeElement);
      if (e.key === "Escape") { pop(null); b.focus(); }
      else if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); all[(at + (e.key === "ArrowDown" ? 1 : all.length - 1)) % all.length].focus(); }
    });
  });
  ["pointerdown", "focusin"].forEach(function (n) { document.addEventListener(n, function (e) { if (!e.target.closest || !e.target.closest(".title-tools")) pop(null); }); });

  /* S-25 문자 꾸미기: 여러 개를 고른 순서대로 넣는다 */
  var deco = document.getElementById("send-deco"), picked = [], insertBtn = $("[data-deco-insert]", deco);
  function decoTab(k) {
    press($$("[data-deco-tab]", deco), function (b) { return b.dataset.decoTab === k; });
    $$("[data-deco-panel]", deco).forEach(function (p) { p.hidden = p.dataset.decoPanel !== k; });
  }
  function decoDraw() { press($$("[data-insert]", deco), function (b) { return picked.indexOf(b) >= 0; }); insertBtn.disabled = !picked.length; }
  $$("[data-deco]").forEach(function (b) { b.addEventListener("click", function () { picked = []; decoDraw(); decoTab(b.dataset.deco); deco.showModal(); }); });
  deco.addEventListener("click", function (e) {
    var t = e.target.closest("[data-deco-tab]"), c = e.target.closest("[data-insert]");
    if (t) decoTab(t.dataset.decoTab);
    if (c) { var i = picked.indexOf(c); if (i >= 0) picked.splice(i, 1); else picked.push(c); decoDraw(); }
  });
  insertBtn.addEventListener("click", function () { var s = picked.map(function (b) { return b.dataset.insert; }).join(""); deco.close(); insert(s); });

  /* 이미지: <input type="file"> 안의 파일 목록을 고른 대로 맞춰 둔다 */
  var fileInput = $("[data-image-file]"), changeAt = -1;
  function pickImage(at) { changeAt = at; fileInput.multiple = at < 0; fileInput.click(); }
  function setImages(list) {
    images.forEach(function (i) { if (list.indexOf(i) < 0 && i.file) URL.revokeObjectURL(i.url); });
    images = list;
    try { var d = new DataTransfer(); images.forEach(function (i) { if (i.file) d.items.add(i.file); }); fileInput.files = d.files; } catch (e) { /* 옛 브라우저: 마지막에 고른 파일만 */ }
    var ul = $("[data-image-list]"); ul.textContent = "";
    images.forEach(function (im, i) {
      var li = document.createElement("li"), pic = document.createElement("img"), x = document.createElement("button"), c = document.createElement("button");
      pic.src = im.url; pic.alt = im.name; x.type = c.type = "button"; x.className = "thumb-x"; x.textContent = "×"; x.setAttribute("aria-label", im.name + " 지우기"); c.className = "thumb-change"; c.textContent = "변경"; c.setAttribute("aria-label", im.name + " 변경");
      x.addEventListener("click", function () { setImages(images.filter(function (y) { return y !== im; })); $("[data-image-add]").focus(); });
      c.addEventListener("click", function () { pickImage(i); });
      li.append(pic, x, c); ul.append(li);
    });
    if (images.length < MAX_IMAGES) { var li = document.createElement("li"), a = document.createElement("button"); a.type = "button"; a.className = "thumb-add"; a.textContent = "+ " + (MAX_IMAGES - images.length) + "장 추가"; a.addEventListener("click", function () { pickImage(-1); }); li.append(a); ul.append(li); }
    var box = $("[data-preview-images]"); box.textContent = ""; box.hidden = !images.length;
    images.forEach(function (im) { var p = document.createElement("img"); p.src = im.url; p.alt = ""; box.append(p); });
    draw();
  }
  $("[data-image-add]").addEventListener("click", function () { if (images.length >= MAX_IMAGES) error("send-image-error", true, null, "이미지는 3장까지 넣을 수 있습니다."); else pickImage(-1); });
  fileInput.addEventListener("change", function () {
    var got = Array.prototype.slice.call(fileInput.files), ok = got.filter(function (f) { return /\.(jpe?g|png)$/i.test(f.name); }).map(function (f) { return { file: f, name: f.name, url: URL.createObjectURL(f) }; });
    if (!got.length) { setImages(images); return; }
    var next = images.slice();
    if (changeAt >= 0) { if (ok[0]) next[changeAt] = ok[0]; } else next = next.concat(ok);
    error("send-image-error", ok.length < got.length || next.length > MAX_IMAGES, null, ok.length < got.length ? "jpg · png 이미지만 넣을 수 있습니다." : "이미지는 3장까지 넣을 수 있어 앞의 3장만 넣었습니다.");
    setImages(next.slice(0, MAX_IMAGES));
  });

  /* 광고 표시 · 수신거부 080 · 링크 도메인 */
  $$("[data-send-toggle]").forEach(function (t) {
    t.addEventListener("change", function () {
      var box = $('[data-option="' + t.dataset.sendToggle + '"]');
      if (box) { box.hidden = !t.checked; $("[data-option-boxes]").hidden = !$$("[data-option]").some(function (o) { return !o.hidden; }); }
      error("send-ad-error", false); trim(); draw();
    });
  });
  unsub.addEventListener("input", function () { error("send-ad-error", false, unsub); trim(); draw(); });
  $$("[data-option-insert]").forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.dataset.optionInsert === "link" ? link : unsub, v = f.value.trim();
      if (!v) { f.focus(); return; }
      insert(f === link ? (/^https?:\/\//.test(v) ? v : "https://" + v) : "\n\n무료수신거부 " + v);
    });
  });
  $$("[data-send-save]").forEach(function (b) {
    b.addEventListener("click", function () {
      if (!text.value.trim()) { needText(); return; }
      var d = { kind: b.dataset.sendSave, title: titleInput.value.trim(), text: text.value, type: type };
      if (emit("save", d) && preview) { if (d.kind === "template") addSaved(d); toast(d.kind === "draft" ? "작성 중인 메시지를 임시저장했습니다." : "저장문자에 템플릿으로 저장했습니다."); }
    });
  });
  function needText() { error("send-text-error", true, text, "메시지를 입력해 주세요."); text.focus(); }

  /* ── 발송 시점(S-21) ── */
  var when = $$("[data-when]"), date = $("[data-reserve-date]"), time = $("[data-date-time]");
  when.forEach(function (b) { b.addEventListener("click", function () { reserve = b.dataset.when === "reserve"; press(when, function (x) { return x === b; }); $("[data-reserve]").hidden = !reserve; error("send-reserve-error", false); draw(); }); });
  function reserveOk() {
    var d = /^(\d{4})\D(\d{2})\D(\d{2})/.exec(date.value), t = /^(\d{1,2}):(\d{2})$/.exec(time.value.trim());
    if (!d || !t || date.getAttribute("aria-invalid")) return false;
    return new Date(+d[1], d[2] - 1, +d[3], +t[1], +t[2]) >= new Date(Date.now() + 9 * 60000); /* 분 단위로 고르므로 1분은 봐준다 */
  }
  [date, time].forEach(function (i) { i.addEventListener("change", function () { if (reserveOk()) { error("send-reserve-error", false, date); time.removeAttribute("aria-invalid"); } }); });

  /* ── 보내기: S-6(받는 사람 없음) → 내용 → 광고 필수 → 예약 시간 → 보냄 ── */
  function valid(testing) {
    if (!testing && !people.length) { needPeople(); return false; }
    if (!text.value.trim() && !images.length) { needText(); return false; }
    if (ad && !(toggleOn("ad") && toggleOn("unsub") && unsub.value.trim())) { error("send-ad-error", true, toggleOn("unsub") && !unsub.value.trim() ? unsub : null); (toggleOn("unsub") && !unsub.value.trim() ? unsub : $('[data-send-toggle="' + (toggleOn("ad") ? "unsub" : "ad") + '"]')).focus(); return false; }
    if (!testing && reserve && !reserveOk()) { error("send-reserve-error", true, date); time.setAttribute("aria-invalid", "true"); date.parentNode.querySelector(".date-open").focus(); return false; }
    return true;
  }
  var submit = $("[data-send-submit]");
  submit.addEventListener("click", function (e) {
    if (submit.classList.contains("is-loading")) { e.preventDefault(); return; } /* 두 번 눌러 두 번 보내지 않게 */
    if (!valid(false) || !emit("submit", { type: type, count: people.length, reserve: reserve ? date.value + " " + time.value : "" })) { e.preventDefault(); return; }
    if (!preview) { submit.classList.add("is-loading"); submit.setAttribute("aria-busy", "true"); return; }
    e.preventDefault();
    var done = document.getElementById("send-done");
    done.querySelector("[data-done-title]").textContent = reserve ? "예약이 접수되었습니다" : "발송이 접수되었습니다";
    done.querySelector("[data-done-text]").innerHTML = reserve ? won(people.length) + "건을 " + date.value + " " + time.value + "에 보냅니다.<br>전송결과 &gt; 예약관리에서 수정·취소할 수 있어요." : won(people.length) + "건이 발송 대기열에 등록되었습니다.<br>처리 결과는 전송결과에서 확인할 수 있어요.";
    done.showModal();
  });
  /* 뒤로 가기로 돌아왔을 때 버튼을 다시 누를 수 있게 */
  window.addEventListener("pageshow", function () { submit.classList.remove("is-loading"); submit.removeAttribute("aria-busy"); });
  var test = document.getElementById("send-test"), testPhone = document.getElementById("send-test-phone");
  $("[data-send-test]").addEventListener("click", function () { if (!people.length) { needPeople(); return; } if (!valid(true)) return; testPhone.value = testPhone.value || people[0].phone; error("send-test-error", false, testPhone); test.showModal(); testPhone.select(); });
  testPhone.addEventListener("input", function () { error("send-test-error", false, testPhone); });
  function sendTest() {
    var p = format(testPhone.value);
    if (!p) { error("send-test-error", true, testPhone); testPhone.focus(); return; }
    test.close();
    if (emit("test", { phone: p }) && preview) toast(p + "으로 테스트 메시지를 보냈습니다. (미리보기)");
  }
  $("[data-send-test-ok]", test).addEventListener("click", sendTest);

  /* 한 줄 입력 칸의 Enter가 화면 전체를 보내지 않게 한다(ASP.NET은 폼이 하나뿐이다) */
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" || e.isComposing || !e.target.matches(".send input:not([type=checkbox]):not([type=file]), #send-test-phone")) return;
    e.preventDefault();
    if (e.target === phone) addTyped(); else if (e.target === libQuery) search(); else if (e.target === testPhone) sendTest();
    else if (e.target === date || e.target === time) e.target.dispatchEvent(new Event("change", { bubbles: true }));
  });

  /* ── 문자함 ── */
  var box = "theme", cat = "", libType = null, query = "", libQuery = $("[data-lib-query]"), cards = $("[data-lib-cards]"), cats = $$("[data-lib-cat]");
  cat = cats.length ? cats[0].dataset.libCat : "";
  function drawLib() {
    var t = libType || type || "SMS", q = query.toLowerCase(), shown = 0;
    $$(".msg-card", cards).forEach(function (c) {
      var ok = c.dataset.box === box && c.dataset.type === t && (box !== "theme" || c.dataset.cat === cat) && (!q || (c.dataset.title + " " + $(".msg-text", c).textContent).toLowerCase().indexOf(q) >= 0);
      c.hidden = !ok; if (ok) shown++;
    });
    press($$("[data-lib-box]"), function (b) { return b.dataset.libBox === box; });
    press($$("[data-lib-type]"), function (b) { return b.dataset.libType === t; });
    press(cats, function (b) { return b.dataset.libCat === cat; });
    $("[data-lib-cats]").hidden = box !== "theme";
    $("[data-saved-edit]").hidden = box !== "saved";
    drawSaved();
    $("[data-lib-auto]").hidden = !libType;
    $("[data-lib-reset]").hidden = !query;
    var empty = $("[data-lib-empty]"); empty.hidden = shown > 0;
    empty.textContent = query ? "검색 결과가 없습니다. 다른 분류나 검색어를 시도해 보세요." : box === "theme" ? "이 분류에는 아직 문자가 없습니다. 다른 분류나 길이를 골라 보세요." : box === "saved" ? "저장한 문자가 없습니다. 내용을 쓰고 「추가」를 눌러 보세요." : "보낸 문자가 없습니다.";
  }
  function search() { query = libQuery.value.trim(); drawLib(); }
  $("[data-lib-search]").addEventListener("click", search);
  $("[data-lib-reset]").addEventListener("click", function () { libQuery.value = ""; search(); libQuery.focus(); });
  $$("[data-lib-box]").forEach(function (b) { b.addEventListener("click", function () { box = b.dataset.libBox; drawLib(); }); });
  $$("[data-lib-type]").forEach(function (b) { b.addEventListener("click", function () { libType = b.dataset.libType; drawLib(); }); });
  $("[data-lib-auto]").addEventListener("click", function () { libType = null; drawLib(); $('[data-lib-type="' + type + '"]').focus(); });
  cats.forEach(function (b) { b.addEventListener("click", function () { cat = b.dataset.libCat; drawLib(); }); });
  /* 저장문자 탭: 왼쪽에서 쓰고 고친다. 카드를 누르면 그 문자를 고치는 상태가 된다 */
  var editing = null, sText = $("[data-saved-text]"), sTitle = $("[data-saved-title]");
  function drawSaved() {
    var t = libType || type || "SMS", n = bytes(sText.value);
    $("[data-saved-byte]").textContent = won(n) + " / " + won(LIMIT[t]) + " byte"; $("[data-saved-byte]").classList.toggle("is-over", n > LIMIT[t]);
    $("[data-saved-state]").textContent = editing ? "편집 중" : "새 저장문자"; $("[data-saved-state]").classList.toggle("is-editing", !!editing);
    $("[data-saved-new]").hidden = !editing; $("[data-saved-update]").disabled = !editing;
    $$(".msg-card", cards).forEach(function (c) { c.classList.toggle("is-editing", c === editing); });
  }
  function editCard(c) { editing = c; sText.value = c ? $(".msg-text", c).textContent : ""; sTitle.value = c && c.dataset.title !== "제목 없음" ? c.dataset.title : ""; error("saved-error", false, sText); drawSaved(); }
  function savedValue() {
    var t = libType || type || "SMS", d = { title: sTitle.value.trim() || "제목 없음", text: sText.value, type: t };
    var w = !d.text.trim() ? "내용을 입력해 주세요." : bytes(d.text) > LIMIT[t] ? (t === "SMS" ? "단문은 90byte까지입니다. 줄이거나 「장문」으로 바꿔 주세요." : "2,000byte까지 쓸 수 있습니다.") : "";
    error("saved-error", !!w, sText, w); if (w) { sText.focus(); return null; } return d;
  }
  sText.addEventListener("input", function () { error("saved-error", false, sText); drawSaved(); });
  $("[data-saved-new]").addEventListener("click", function () { editCard(null); sText.focus(); });
  $("[data-saved-add]").addEventListener("click", function () { var d = savedValue(); if (!d) return; d.kind = "card"; if (emit("save", d) && preview) { editCard(addSaved(d)); toast("저장문자에 추가했습니다."); } });
  $("[data-saved-update]").addEventListener("click", function () { var d = savedValue(); if (!d || !editing) return; if (emit("update", d) && preview) { setCard(editing, d); drawLib(); toast("저장문자를 수정했습니다."); } });
  $("[data-saved-use]").addEventListener("click", function () { if (!sText.value.trim()) { error("saved-error", true, sText, "내용을 입력해 주세요."); sText.focus(); return; } var p = editing && $(".msg-bubble img", editing); use(sTitle.value.trim(), sText.value, p ? p.src : ""); });
  function setCard(c, d) { c.dataset.type = d.type; c.dataset.title = d.title; $(".msg-text", c).textContent = d.text; $(".msg-title", c).textContent = d.title; $(".msg-body", c).setAttribute("aria-label", d.title + " — 편집 칸에서 열기"); }
  /* 카드 내용을 위 작성 칸에 넣고 그리로 올라간다 */
  function use(title, body, img) {
    setImages(img ? [{ url: img, name: title }] : []);
    manual = null; fill(title, body);
    var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    text.focus({ preventScroll: true }); titleInput.closest(".send-step").scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
  }
  function addSaved(d) {
    var c = $('[data-box="saved"]', cards) || $('[data-box="theme"]', cards); if (!c) return null;
    var save, del = $("[data-card-delete]", cards), pic;
    c = c.cloneNode(true); save = $("[data-card-save]", c);
    if (save && del) save.replaceWith(del.cloneNode(true));
    c.dataset.box = "saved"; delete c.dataset.cat;
    if ((pic = $("img", c))) pic.remove();
    if (d.img) { pic = document.createElement("img"); pic.src = d.img; pic.alt = ""; $(".msg-bubble", c).prepend(pic); }
    setCard(c, { title: d.title || "제목 없음", text: d.text, type: d.type });
    cards.prepend(c); drawLib(); return c;
  }
  var delBox = document.getElementById("send-delete"), delCard = null;
  cards.addEventListener("click", function (e) {
    var b = e.target.closest("button"), c = b && b.closest(".msg-card"); if (!c) return;
    var pic = $(".msg-bubble img", c), sent = c.dataset.box === "sent", d = { title: sent ? "" : c.dataset.title, text: $(".msg-text", c).textContent, type: c.dataset.type, img: pic ? pic.src : "" };
    if (b.hasAttribute("data-card-save")) { d.kind = "card"; if (emit("save", d) && preview) { addSaved(d); toast("저장문자에 저장했습니다."); } return; }
    if (b.hasAttribute("data-card-delete")) { delCard = c; $("[data-delete-text]", delBox).textContent = sent ? "이 보낸 문자를 목록에서 삭제할까요?" : "이 저장 문자를 삭제할까요?"; delBox.showModal(); return; }
    /* 저장문자의 본문을 누르면 왼쪽 편집 칸에 열린다. 나머지는 위 작성 칸으로 */
    if (c.dataset.box === "saved" && b.classList.contains("msg-body")) { editCard(c); sText.focus(); return; }
    use(d.title, d.text, d.img);
  });
  $("[data-delete-ok]", delBox).addEventListener("click", function () {
    var c = delCard; delBox.close(); if (!c) return;
    if (emit("delete", { box: c.dataset.box, title: c.dataset.title, text: $(".msg-text", c).textContent }) && preview) { if (editing === c) editCard(null); c.remove(); drawLib(); toast("삭제했습니다."); $('[data-lib-box="' + box + '"]').focus(); }
  });

  /* 서버가 값을 채워서 돌려준 경우(오류 뒤 다시 보기)에도 맞는 모양으로 시작한다 */
  addPeople(($('[data-send-value="phones"]').value || "").split(",").map(format).filter(Boolean).map(function (p) { return { name: "직접입력", phone: p }; }));
  setImages([]); drawAddr(); drawLib();

  /* 미리보기: 주소 끝의 #이름으로 탭을 열어 둔다 */
  if (preview) {
    var go = { long: '[data-type="LMS"]', multi: '[data-type="MMS"]', excel: '[data-panel="send-excel"]', reserve: '[data-when="reserve"]', saved: '[data-lib-box="saved"]', sent: '[data-lib-box="sent"]', char: '[data-deco="char"]', emoji: '[data-deco="emoji"]', "var": '[data-deco="var"]' }, key = location.hash.slice(1);
    if (key.indexOf("to=") === 0) { phone.value = key.slice(3); $("[data-send-add]").click(); } /* 주소록 관리에서 고른 번호(미리보기용) */
    if (go[key]) $(go[key]).click();
    else if (key === "empty" || key === "done") document.getElementById("send-" + key).showModal();
  }
})();
