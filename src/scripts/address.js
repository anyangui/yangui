/* 주소록 화면 — E-1 관리(pages/address.html) · E-2 등록(address-add.html) · E-4 등록대행(address-help.html). 모양은 styles/pages/address.css
 *
 * 서버가 할 일은 이벤트로 알린다(바깥 .addr에서 받는다. detail에 값이 들어 있다). data-preview가 있으면 서버 없이 화면만 바뀐다.
 *   E-1  address:send(kind: normal|ad, people) · address:save(mode: add|edit, 값, before) · address:delete(people) · address:move · address:copy(group, people)
 *        · address:block(people) · address:dedupe(people: 지울 줄) · address:group(name) · address:export · address:tool(name: block|trash)
 *   E-2  address:save(mode: add, 값) · address:upload(파일은 입력 칸 안에 있다) · address:sample · address:import(from: google|outlook)
 *   E-4  address:request(보내기 직전. preventDefault하면 멈춘다)
 * 여기의 검사는 안내용이다. 번호 형식·중복·수신거부·파일 형식과 크기·동의 여부는 서버에서 반드시 다시 확인한다. */
(function () {
  "use strict";
  var root = document.querySelector("[data-address], [data-address-add], [data-address-help]");
  if (!root) return;
  var $ = function (s, r) { return (r || root).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || root).querySelectorAll(s)); };
  var preview = root.hasAttribute("data-preview"), key = preview ? location.hash.slice(1) : "";
  var digits = function (v) { return v.replace(/\D/g, ""); };
  var won = function (n) { return n.toLocaleString("ko-KR"); };
  var today = function () { var d = new Date(), z = function (n) { return ("0" + n).slice(-2); }; return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()); };
  function emit(name, detail) { return root.dispatchEvent(new CustomEvent("address:" + name, { bubbles: true, cancelable: true, detail: detail || {} })) && preview; }
  /* 010·011…·02·지역번호·070·080·15xx. 하이픈을 넣어 돌려준다. 형식이 틀리면 "" */
  function phone(v) {
    var d = digits(v); if (/[^\d\s().-]/.test(v.trim())) return "";
    var m = /^(01[016789])(\d{3,4})(\d{4})$/.exec(d) || /^(02)(\d{3,4})(\d{4})$/.exec(d) || /^(0[3-8]\d)(\d{3,4})(\d{4})$/.exec(d);
    return m ? m.slice(1).join("-") : /^1[568]\d{6}$/.test(d) ? d.slice(0, 4) + "-" + d.slice(4) : "";
  }
  function error(id, on, field, words) {
    var p = document.getElementById(id); if (words) p.lastChild.textContent = words;
    p.hidden = !on; if (field) { if (on) field.setAttribute("aria-invalid", "true"); else field.removeAttribute("aria-invalid"); }
  }
  var toastTimer;
  function toast(words, tone) {
    var t = document.querySelector(".addr-toast");
    if (!t) { t = document.createElement("div"); t.setAttribute("role", "status"); document.body.append(t); }
    t.className = "toast addr-toast toast--" + (tone || "success"); t.textContent = words; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; }, 3000);
  }
  function download(name, rows) {
    var csv = "\uFEFF" + rows.map(function (r) { return r.map(function (v) { return '"' + String(v).replace(/"/g, '""') + '"'; }).join(","); }).join("\r\n");
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" })); a.download = name;
    document.body.append(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }
  /* 칸에서 Enter: 폼 전체가 서버로 가지 않게 막고 그 칸의 일을 한다 */
  function onEnter(el, fn) { el.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.isComposing && e.target.tagName === "INPUT") { e.preventDefault(); if (fn) fn(); } }); }

  /* ───────────── E-1 주소록 관리 ───────────── */
  function manage() {
    var body = $("[data-rows]"), all = $("[data-check-all]"), query = $("[data-query]"), none = $("[data-none]"), picked = $("[data-picked]");
    var group = "", model = body.rows[0] ? body.rows[0].cloneNode(true) : null;
    var rows = function () { return $$("tr", body); }, shown = function () { return rows().filter(function (r) { return !r.hidden; }); };
    var checked = function () { return rows().filter(function (r) { return $("[data-check]", r).checked; }); };
    var info = function (r) { return { name: $(".c-name", r).textContent, phone: $(".c-phone", r).textContent, group: r.dataset.group, memo: r.dataset.memo || "" }; };
    var groups = function () { return $$("[data-group-pick]").map(function (b) { return b.dataset.groupPick; }).filter(Boolean); };

    /* 좁은 목록에서 이름 옆에 그룹이 바로 붙도록 이름 폭을 알려 준다 */
    var ruler = document.createElement("canvas").getContext("2d");
    function measure(r) { ruler.font = "500 14px " + getComputedStyle(document.body).fontFamily; r.style.setProperty("--name-w", Math.ceil(ruler.measureText($(".c-name", r).textContent).width) + "px"); }
    function draw() {
      var q = query.value.trim().toLowerCase(), qd = digits(q), vis = 0;
      rows().forEach(function (r) {
        var d = info(r), hit = (!group || d.group === group) && (!q || d.name.toLowerCase().indexOf(q) >= 0 || d.phone.indexOf(q) >= 0 || (qd.length > 4 && !/[^\d\s-]/.test(q) && digits(d.phone).indexOf(qd) >= 0));
        r.hidden = !hit; if (hit) vis++; else $("[data-check]", r).checked = false; /* 안 보이는 사람이 함께 지워지거나 발송되지 않게 */
      });
      none.hidden = vis > 0; if (!vis) none.textContent = q ? "‘" + query.value.trim() + "’ 검색 결과가 없습니다." : "이 그룹에 연락처가 없습니다.";
      drawPicked();
    }
    function drawPicked() {
      var c = checked(), v = shown();
      rows().forEach(function (r) { r.classList.toggle("is-picked", $("[data-check]", r).checked); });
      all.checked = v.length > 0 && c.length === v.length; all.indeterminate = c.length > 0 && c.length < v.length; all.disabled = !v.length;
      picked.hidden = !c.length; $("[data-picked-count]").textContent = won(c.length) + "명 선택됨"; if (!c.length) closeMenus();
    }
    function clearPicks() { rows().forEach(function (r) { $("[data-check]", r).checked = false; }); drawPicked(); }
    body.addEventListener("change", function (e) { if (e.target.matches("[data-check]")) drawPicked(); });
    all.addEventListener("change", function () { shown().forEach(function (r) { $("[data-check]", r).checked = all.checked; }); drawPicked(); });
    query.addEventListener("input", draw); onEnter(query);

    /* 그룹 */
    $("[data-groups]").addEventListener("click", function (e) { var b = e.target.closest("[data-group-pick]"); if (!b) return; pickGroup(b); });
    function pickGroup(b) { group = b.dataset.groupPick; $$("[data-group-pick]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); draw(); }
    var gBox = $("[data-group-new]"), gName = document.getElementById("addr-group-new"), gOpen = $("[data-group-open]");
    function groupBox(on, focus) { gBox.hidden = !on; gOpen.setAttribute("aria-expanded", String(on)); gName.value = ""; error("addr-group-error", false, gName); if (focus) (on ? gName : gOpen).focus(); }
    gOpen.addEventListener("click", function () { groupBox(gBox.hidden, true); });
    $("[data-group-cancel]").addEventListener("click", function () { groupBox(false, true); });
    gName.addEventListener("input", function () { error("addr-group-error", false, gName); });
    function saveGroup() {
      var n = gName.value.trim(), dup = n === "전체" || groups().indexOf(n) >= 0;
      if (!n || dup) { error("addr-group-error", true, gName, n ? "이미 있는 그룹명입니다." : "그룹명을 입력해 주세요."); gName.focus(); return; }
      if (emit("group", { name: n })) { addGroup(n); groupBox(false, true); toast("‘" + n + "’ 그룹을 추가했습니다."); }
    }
    $("[data-group-save]").addEventListener("click", saveGroup); onEnter(gName, saveGroup);
    function addGroup(n) {
      if (groups().indexOf(n) >= 0) return;
      var li = $("[data-groups] li").cloneNode(true), b = $("button", li), o = document.createElement("option");
      b.dataset.groupPick = n; b.setAttribute("aria-pressed", "false"); $("span", b).textContent = n; $("b", b).textContent = "0"; $("[data-groups]").append(li);
      o.textContent = n; $("#af-group").append(o);
    }
    /* 미리보기에서 그룹 옆 숫자를 늘리고 줄인다 */
    function count(name, by) { $$("[data-group-pick]").forEach(function (b) { if (b.dataset.groupPick === name) { var n = $("b", b); n.textContent = Math.max(0, parseInt(digits(n.textContent), 10) + by); } }); }

    /* 고른 사람으로 할 일 */
    function menus() { return $$("[data-menu]"); }
    function closeMenus(focus) { menus().forEach(function (b) { if (b.getAttribute("aria-expanded") === "true" && focus) b.focus(); b.setAttribute("aria-expanded", "false"); $('[data-menu-list="' + b.dataset.menu + '"]').hidden = true; }); }
    picked.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var c = checked(), people = c.map(info);
      if (b.dataset.menu) {
        var was = b.getAttribute("aria-expanded") === "true", ul = $('[data-menu-list="' + b.dataset.menu + '"]'); closeMenus(); if (was) return;
        ul.textContent = ""; groups().forEach(function (g) { var li = document.createElement("li"), x = document.createElement("button"); x.type = "button"; x.textContent = g; x.dataset.to = g; x.dataset.how = b.dataset.menu; li.append(x); ul.append(li); });
        ul.hidden = false; b.setAttribute("aria-expanded", "true"); ul.querySelector("button").focus(); return;
      }
      if (b.dataset.to) {
        var to = b.dataset.to, move = b.dataset.how === "move"; closeMenus();
        if (emit(move ? "move" : "copy", { group: to, people: people })) {
          c.forEach(function (r) {
            if (move) { if (r.dataset.group !== to) { count(r.dataset.group, -1); count(to, 1); setRow(r, { group: to }); } }
            else if (r.dataset.group !== to) { var d = info(r); d.group = to; var n = r.cloneNode(true); setRow(n, d); $("[data-check]", n).checked = false; r.after(n); count(to, 1); count("", 1); }
          });
          clearPicks(); draw(); toast(won(c.length) + "명을 ‘" + to + "’ 그룹으로 " + (move ? "이동" : "복사") + "했습니다.");
        }
        return;
      }
      if (b.dataset.send) { if (emit("send", { kind: b.dataset.send, people: people })) location.href = (b.dataset.send === "ad" ? "send-ad" : "send") + ".html#to=" + people.map(function (p) { return digits(p.phone); }).join(","); return; }
      if (b.hasAttribute("data-block-picked")) { if (emit("block", { people: people })) { clearPicks(); query.focus(); toast(won(c.length) + "명을 수신거부로 등록했습니다."); } return; }
      if (b.hasAttribute("data-delete-picked")) askDelete(c, "선택한 " + won(c.length) + "명의 주소를 삭제할까요?");
    });
    document.addEventListener("click", function (e) { if (!e.target.closest(".pop-wrap")) closeMenus(); });
    picked.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeMenus(true); return; }
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      var L = $$("[data-menu-list]:not([hidden]) button", picked), i = L.indexOf(document.activeElement); if (i < 0) return;
      e.preventDefault(); L[(i + (e.key === "ArrowDown" ? 1 : L.length - 1)) % L.length].focus();
    });

    /* 삭제 확인 */
    var box = document.getElementById("addr-confirm"), job = null;
    function ask(title, words, ok, fn) { $(".modal-title", box).textContent = title; $("[data-confirm-text]", box).textContent = words; $("[data-confirm-ok]", box).textContent = ok; job = fn; box.showModal(); }
    $("[data-confirm-ok]", box).addEventListener("click", function () { var fn = job; job = null; box.close(); if (fn) fn(); });
    box.addEventListener("close", function () { job = null; });
    function askDelete(list, words) { ask("주소 삭제", words, "삭제", function () { if (emit("delete", { people: list.map(info) })) { removeRows(list); toast(won(list.length) + "명을 삭제했습니다."); } }); }
    function removeRows(list) { list.forEach(function (r) { if (r === editing) closeForm(); count(r.dataset.group, -1); count("", -1); r.remove(); }); draw(); query.focus({ preventScroll: true }); }

    $("[data-dedupe]").addEventListener("click", function () {
      var seen = {}, out = rows().filter(function (r) { var d = digits(info(r).phone); if (seen[d]) return true; seen[d] = 1; return false; });
      if (!out.length) { toast("중복된 번호가 없습니다.", "info"); return; }
      ask("중복번호 제거", "중복된 번호 " + won(out.length) + "건을 찾았습니다. 목록에서 위에 있는 연락처만 남기고 지울까요?", "제거", function () { if (emit("dedupe", { people: out.map(info) })) { removeRows(out); toast("중복 번호 " + won(out.length) + "건을 제거했습니다."); } });
    });
    $$("[data-tool]").forEach(function (b) { b.addEventListener("click", function () { if (emit("tool", { name: b.dataset.tool })) toast(b.textContent.trim() + " — 기존 기능을 연결할 자리입니다.", "info"); }); });
    $("[data-export]").addEventListener("click", function () { if (emit("export")) { download("주소록.csv", [["이름", "전화번호", "그룹", "등록일"]].concat(rows().map(function (r) { var d = info(r); return [d.name, d.phone, d.group, $(".c-date", r).textContent]; }))); toast("주소록을 내려받았습니다."); } });

    /* 추가 · 수정 */
    var form = $("[data-form]"), editing = null, opener = null, addBtn = $("[data-add-open]"), fPhone = $("#af-phone"), fName = $("#af-name"), pMsg = $("#af-phone-msg");
    function phoneMsg(words, good) { pMsg.textContent = words; pMsg.hidden = !words; pMsg.className = "field-msg field-msg--" + (good ? "success" : "error"); if (words && !good) fPhone.setAttribute("aria-invalid", "true"); else fPhone.removeAttribute("aria-invalid"); }
    function clearForm() { $$("[data-f]", form).forEach(function (f) { f.value = ""; }); phoneMsg(""); error("af-name-error", false, fName); }
    function markEdit() { $$("[data-edit]", body).forEach(function (b) { b.setAttribute("aria-pressed", String(!!editing && editing.contains(b))); }); addBtn.setAttribute("aria-expanded", String(!form.hidden && !editing)); }
    function openForm(r, by) {
      editing = r; opener = by; clearForm(); form.hidden = false;
      $("[data-form-title]").textContent = r ? "주소 수정" : "주소 추가"; $("[data-form-save]").textContent = r ? "저장" : "추가"; $("[data-form-clear]").hidden = !!r;
      if (r) { var d = info(r); fPhone.value = d.phone; fName.value = d.name; $("#af-memo").value = d.memo; $("#af-group").value = d.group; }
      markEdit(); fPhone.focus({ preventScroll: true }); form.scrollIntoView({ block: "nearest" });
    }
    function closeForm() { form.hidden = true; editing = null; clearForm(); markEdit(); }
    addBtn.addEventListener("click", function () { if (!form.hidden && !editing) { closeForm(); return; } openForm(null, addBtn); });
    $$("[data-form-close]").forEach(function (b) { b.addEventListener("click", function () { var o = opener; closeForm(); if (o && o.isConnected) o.focus(); }); });
    form.addEventListener("keydown", function (e) { if (e.key === "Escape") $("[data-form-close]", form).click(); });
    $("[data-form-clear]").addEventListener("click", function () { clearForm(); fPhone.focus(); });
    fPhone.addEventListener("input", function () { phoneMsg(""); }); fName.addEventListener("input", function () { error("af-name-error", false, fName); });
    $("[data-check-phone]").addEventListener("click", function () { var p = phone(fPhone.value); if (/^01/.test(p)) { fPhone.value = p; phoneMsg("전송할 수 있는 번호 형식입니다.", true); } else { phoneMsg(fPhone.value.trim() ? "휴대폰 번호 형식이 아닙니다. 다시 확인해 주세요." : "핸드폰 번호를 입력해 주세요."); fPhone.focus(); } });
    /* 그룹 고르기와 새 그룹명은 둘 중 하나만 */
    $("#af-new").addEventListener("input", function () { if (this.value.trim()) $("#af-group").value = ""; });
    $("#af-group").addEventListener("change", function () { if (this.value) $("#af-new").value = ""; });
    function setRow(r, d) {
      if (d.name) { $(".c-name", r).textContent = d.name; $("[data-edit]", r).setAttribute("aria-label", d.name + " 수정"); $("[data-delete]", r).setAttribute("aria-label", d.name + " 삭제"); }
      if (d.phone) $(".c-phone", r).textContent = d.phone;
      if (d.name || d.phone) $("[data-check]", r).setAttribute("aria-label", $(".c-name", r).textContent + " " + $(".c-phone", r).textContent + " 선택");
      if (d.group) { r.dataset.group = d.group; $(".addr-tag", r).textContent = d.group; $(".c-phone", r).title = d.group; }
      if (d.memo !== undefined) { r.dataset.memo = d.memo; $(".c-name", r).title = d.memo; }
      measure(r);
    }
    function saveForm() {
      var p = phone(fPhone.value), n = fName.value.trim(), bad = null;
      error("af-name-error", !n, fName); if (!n) bad = fName;
      if (!p) { phoneMsg(fPhone.value.trim() ? "전화번호 형식을 확인해 주세요." : "핸드폰 번호를 입력해 주세요."); bad = fPhone; }
      if (bad) { bad.focus(); return; }
      var ng = $("#af-new").value.trim(), d = { name: n, phone: p, fax: $("#af-fax").value.trim(), email: $("#af-email").value.trim(), memo: $("#af-memo").value.trim(), group: ng || $("#af-group").value || "일반 회원", newGroup: !!ng }, r = editing;
      if (!emit("save", Object.assign({ mode: r ? "edit" : "add", before: r ? info(r) : null }, d))) return;
      if (ng) addGroup(ng);
      if (r) { if (r.dataset.group !== d.group) { count(r.dataset.group, -1); count(d.group, 1); } setRow(r, d); var o = opener; closeForm(); draw(); if (o && o.isConnected) o.focus(); toast("‘" + n + "’ 연락처를 수정했습니다."); return; }
      if (model) { r = model.cloneNode(true); r.hidden = false; $("[data-check]", r).checked = false; setRow(r, d); $(".c-date", r).textContent = today(); body.prepend(r); count(d.group, 1); count("", 1); }
      clearForm(); query.value = ""; pickGroup($("[data-group-pick]")); fPhone.focus({ preventScroll: true }); toast("‘" + n + "’ 연락처를 추가했습니다.");
    }
    $("[data-form-save]").addEventListener("click", saveForm); onEnter(form, saveForm);
    body.addEventListener("click", function (e) {
      var b = e.target.closest("button"), r = b && b.closest("tr"); if (!r) return;
      if (b.hasAttribute("data-edit")) openForm(r, b); else askDelete([r], info(r).name + " 님의 주소를 삭제할까요?");
    });
    $$("tr[data-locked]", body).forEach(function (r) { $$("[data-edit], [data-delete]", r).forEach(function (b) { b.disabled = true; b.title = "080 수신거부 번호는 수정·삭제할 수 없습니다."; }); });
    rows().forEach(measure); if (document.fonts) document.fonts.ready.then(function () { rows().forEach(measure); });
    draw(); markEdit();

    if (key === "add") addBtn.click();
    if (key === "edit") $("[data-edit]", body).click();
    if (key === "group") gOpen.click();
    if (key === "delete") $("[data-delete]", body).click();
    if (key === "picked") { rows().slice(0, 3).forEach(function (r) { $("[data-check]", r).checked = true; }); drawPicked(); }
    if (key === "none") { query.value = "홍길동"; draw(); }
  }

  /* ───────────── E-2 주소록 등록 ───────────── */
  function register() {
    function mode(k) { $$("[data-mode]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.mode === k)); }); $$("[data-panel]").forEach(function (p) { p.hidden = p.dataset.panel !== k; }); }
    $$("[data-mode]").forEach(function (b) { b.addEventListener("click", function () { mode(b.dataset.mode); }); });
    var box = $("[data-single]"), name = $("#aa-name"), tel = $("#aa-phone"), done = $("[data-done]");
    function clear() { $$("[data-f]", box).forEach(function (f) { f.value = ""; }); error("aa-name-error", false, name); error("aa-phone-error", false, tel); }
    function save() {
      var n = name.value.trim(), p = phone(tel.value);
      error("aa-phone-error", !p, tel, tel.value.trim() ? "전화번호 형식을 확인해 주세요." : "전화번호를 입력해 주세요."); error("aa-name-error", !n, name);
      if (!n || !p) { (n ? tel : name).focus(); return; }
      var d = { mode: "add", name: n, phone: p, email: $("#aa-email").value.trim(), group: $("#aa-group").value, memo: $("#aa-memo").value.trim() };
      if (!emit("save", d)) return;
      added(d); clear(); name.focus(); toast("‘" + n + "’ 연락처가 등록되었습니다.");
    }
    function added(d) {
      var li = document.createElement("li"), i = document.createElement("i"), t = document.createElement("div"), a = document.createElement("strong"), b = document.createElement("span");
      i.textContent = Array.from(d.name)[0]; i.setAttribute("aria-hidden", "true"); a.textContent = d.name + (d.group ? " · " + d.group : ""); b.textContent = d.phone + (d.email ? " · " + d.email : "");
      t.append(a, b); li.append(i, t); done.prepend(li); while (done.children.length > 5) done.lastChild.remove();
      done.hidden = false; $("[data-done-empty]").hidden = true; $("[data-done-link]").hidden = false;
    }
    name.addEventListener("input", function () { error("aa-name-error", false, name); }); tel.addEventListener("input", function () { error("aa-phone-error", false, tel); });
    $("[data-single-save]").addEventListener("click", save); onEnter(box, save);
    $("[data-single-reset]").addEventListener("click", function () { clear(); name.focus(); });

    /* 엑셀: 고른 파일 줄에 「업로드」를 붙인다 */
    $("[data-excel]").addEventListener("file-upload:change", function (e) {
      var li = $(".file-item", this), file = e.detail.files[0]; if (!li) return;
      var b = document.createElement("button"); b.type = "button"; b.className = "btn btn--primary btn--s"; b.textContent = "업로드"; li.append(b);
      b.addEventListener("click", function () {
        if (b.classList.contains("is-loading") || !emit("upload", { name: file.name, size: file.size })) return;
        b.classList.add("is-loading"); b.setAttribute("aria-busy", "true");
        setTimeout(function () { b.remove(); li.classList.add("is-done"); $(".file-meta", li).textContent = "업로드를 시작했습니다. 처리 후 결과를 알려드립니다."; toast("‘" + file.name + "’ 업로드를 시작했습니다."); }, 600);
      });
    });
    $("[data-sample]").addEventListener("click", function () { if (emit("sample")) { download("주소록_샘플양식.csv", [["이름", "전화번호", "이메일", "그룹"], ["홍길동", "010-1234-5678", "hong@email.com", "VIP 고객"], ["김철수", "010-2345-6789", "kim@email.com", "신규 고객"]]); toast("샘플 양식을 내려받았습니다."); } });
    $$("[data-import]").forEach(function (b) { b.addEventListener("click", function () { if (emit("import", { from: b.dataset.import })) toast((b.dataset.import === "google" ? "Google" : "Outlook") + " 연동 화면을 연결할 자리입니다.", "info"); }); });

    if (key === "excel" || key === "import") mode(key);
    if (key === "added") added({ name: "홍길동", phone: "010-1234-5678", email: "hong@email.com", group: "VIP 고객" });
  }

  /* ───────────── E-4 주소록 등록대행 ───────────── */
  function help() {
    var file = $("#ah-file"), tel = $("#ah-phone"), agree = $("[data-agree]"), name = $("[data-file-name]"), save = $("[data-help-save]"), done = document.getElementById("help-done");
    function showFile() { var f = file.files[0]; name.textContent = f ? f.name : "선택된 파일 없음"; name.parentNode.classList.toggle("is-picked", !!f); }
    file.addEventListener("change", function () {
      var f = file.files[0], ok = !f || /\.(xlsx?|txt|csv)$/i.test(f.name); if (!ok) file.value = "";
      showFile(); error("ah-file-error", !ok, file, "xls, xlsx, txt, csv 파일만 올릴 수 있습니다.");
    });
    tel.addEventListener("input", function () { error("ah-phone-error", false, tel); });
    agree.addEventListener("change", function () { error("ah-agree-error", false, agree); });
    function reset() { file.value = ""; showFile(); $("#ah-memo").value = ""; agree.checked = false; error("ah-file-error", false, file); error("ah-agree-error", false, agree); error("ah-phone-error", false, tel); }
    $("[data-help-reset]").addEventListener("click", reset); onEnter(root);
    save.addEventListener("click", function (e) {
      if (save.classList.contains("is-loading")) { e.preventDefault(); return; }
      var f = file.files[0], p = /^01/.test(phone(tel.value));
      error("ah-phone-error", !p, tel); error("ah-file-error", !f, file, "파일을 선택해 주세요."); error("ah-agree-error", !agree.checked, agree);
      if (!p || !f || !agree.checked) { e.preventDefault(); (!p ? tel : !f ? file : agree).focus(); return; }
      var ok = root.dispatchEvent(new CustomEvent("address:request", { bubbles: true, cancelable: true, detail: { phone: tel.value, file: f.name, memo: $("#ah-memo").value } }));
      if (!ok) { e.preventDefault(); return; }
      if (!preview) { save.classList.add("is-loading"); save.setAttribute("aria-busy", "true"); return; }
      e.preventDefault(); request(f.name); reset(); done.showModal();
    });
    window.addEventListener("pageshow", function () { save.classList.remove("is-loading"); save.removeAttribute("aria-busy"); });
    function request(n) {
      var body = $("[data-history]"), tr = body.insertRow(0); [body.rows.length, today(), n, "접수"].forEach(function (v) { tr.insertCell().textContent = v; });
      $("[data-history-empty]").hidden = true;
    }
    if ($("[data-history]").rows.length) $("[data-history-empty]").hidden = true; /* 서버가 내역을 채워 준 경우 */
    if (key === "done") { request("고객명단_2026.xlsx"); done.showModal(); }
  }

  if (root.hasAttribute("data-address")) manage(); else if (root.hasAttribute("data-address-add")) register(); else help();
})();
