/* 로그인 · 찾기 · 회원가입 화면 공통 동작.
 *   비밀번호 보기/숨기기   .field-wrap--password 안에 눈 버튼을 넣는다
 *   빈 칸 확인            [data-auth-submit]을 누를 때 data-required="안내 id" 칸이 비었으면 보내지 않고 안내한다. 여러 칸이 같은 안내를 써도 된다(이메일, 전화번호)
 *   두 칸이 같은지        data-same="다른 칸 id" data-same-text="다를 때 문구" (비밀번호 재입력)
 *   칸 옆 버튼            data-needs="칸 id"인 버튼(인증요청·중복확인·확인)은 그 칸이 비었으면 눌러도 진행하지 않고 안내한다
 *   서버 오류             [data-server-error]에 글자가 있으면 입력 칸을 오류 모양으로 바꾼다. 다시 입력하면 지운다
 *   약관 동의             [data-agree]를 모두 골라야 [data-auth-submit]이 눌린다. [data-agree-all]은 한 번에 고르기
 * 빈 칸과 서로 같은지만 확인한다. 형식·중복·인증 결과는 서버가 판단하고, 입력값은 이 파일이 저장하거나 보내지 않는다. */
(function () {
  "use strict";
  var EYE = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.333 8S3.733 3.333 8 3.333 14.667 8 14.667 8 12.267 12.667 8 12.667 1.333 8 1.333 8z"/><circle cx="8" cy="8" r="2"/><path class="slash" d="M2.5 13.5l11-11"/></svg>';
  var all = function (root, sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); };

  all(document, ".field-wrap--password").forEach(function (wrap) {
    var input = wrap.querySelector("input"), eye = document.createElement("button");
    eye.type = "button"; eye.className = "password-eye"; eye.innerHTML = EYE;
    eye.setAttribute("aria-label", "비밀번호 보기"); eye.setAttribute("aria-pressed", "false");
    function show(on) { input.type = on ? "text" : "password"; eye.setAttribute("aria-pressed", String(on)); }
    input.dataset.secret = "";
    eye.addEventListener("click", function () { show(input.type === "password"); });
    wrap.append(eye);
    /* 보낼 때는 다시 숨긴다: 브라우저가 비밀번호를 일반 글자로 기억하지 않게 */
    wrap.hidePassword = function () { show(false); };
  });

  all(document, "[data-auth-form]").forEach(function (box) {
    var fields = all(box, "[data-required]"), needs = all(box, "[data-needs]");
    var submit = box.querySelector("[data-auth-submit]"), server = box.querySelector("[data-server-error]");
    var isEmpty = function (f) { return f.type === "password" || "secret" in f.dataset ? !f.value : !f.value.trim(); };
    var differs = function (f) { var o = f.dataset.same && document.getElementById(f.dataset.same); return !!o && !!f.value && f.value !== o.value; };

    function mark(field, id) {
      if (id) { field.setAttribute("aria-invalid", "true"); field.setAttribute("aria-describedby", id); }
      else { field.removeAttribute("aria-invalid"); field.removeAttribute("aria-describedby"); }
    }
    /* 안내 문장 하나를 함께 쓰는 칸끼리 묶어서 판단한다. 잘못된 칸 목록을 돌려준다 */
    function check(list) {
      var ids = list.map(function (f) { return f.dataset.required; }).filter(function (id, i, a) { return a.indexOf(id) === i; }), wrong = [];
      ids.forEach(function (id) {
        var msg = document.getElementById(id), text = msg.lastChild, group = list.filter(function (f) { return f.dataset.required === id; });
        var bad = group.filter(function (f) { return isEmpty(f) || differs(f); });
        if (!msg.dataset.text) msg.dataset.text = text.textContent;
        text.textContent = bad.length && !isEmpty(bad[0]) ? bad[0].dataset.sameText : msg.dataset.text;
        msg.hidden = !bad.length;
        group.forEach(function (f) { mark(f, bad.indexOf(f) < 0 ? "" : id); });
        wrong = wrong.concat(bad);
      });
      return wrong;
    }
    function clearServer() {
      if (!server || !server.textContent) return;
      server.textContent = ""; fields.forEach(function (f) { mark(f); });
    }
    function busy(button, on) {
      button.classList.toggle("is-loading", on);
      if (on) button.setAttribute("aria-busy", "true"); else button.removeAttribute("aria-busy");
    }
    function stop(e, wrong) { e.preventDefault(); e.stopImmediatePropagation(); wrong[0].focus(); }
    function send(button, e) { /* 바로 켜서 빠르게 두 번 눌러도 한 번만 보낸다 */
      busy(button, true);
      setTimeout(function () { if (e.defaultPrevented) busy(button, false); }, 0);
    }

    if (server) {
      server.textContent = server.textContent.trim();
      if (server.textContent) {
        server.id = server.id || "auth-server-error";
        server.setAttribute("role", "alert");
        fields.forEach(function (f) { mark(f, server.id); });
        /* 아이디가 남아 있으면 비밀번호부터 다시 치면 된다 */
        if (fields.length) (fields.filter(isEmpty)[0] || fields[fields.length - 1]).focus();
      }
    }

    fields.forEach(function (f) {
      f.addEventListener("input", function () {
        clearServer();
        var same = fields.filter(function (x) { return x.dataset.required === f.dataset.required; });
        if (!document.getElementById(f.dataset.required).hidden) { if (!isEmpty(f)) mark(f); if (!same.some(isEmpty)) check(same); }
        /* 비밀번호를 고치면 아래 재입력 칸의 「서로 다릅니다」도 다시 본다 */
        fields.forEach(function (x) { if (f.id && x.dataset.same === f.id && x.value && !document.getElementById(x.dataset.required).hidden) check([x]); });
      });
    });
    /* Enter: 다음 버튼이 아직 잠겨 있으면 칸 옆 버튼(확인), 아니면 다음 버튼. 한 페이지에 폼이 하나인 ASP.NET에서 다른 버튼이 눌리지 않게 */
    all(box, "input.input").forEach(function (f) {
      f.addEventListener("keydown", function (e) {
        if (e.key !== "Enter" || e.isComposing || !submit) return;
        e.preventDefault();
        var side = needs.filter(function (b) { return b.dataset.needs.split(" ").indexOf(f.id) >= 0; })[0];
        (submit.disabled && side ? side : submit).click();
      });
    });

    needs.forEach(function (b) {
      b.addEventListener("click", function (e) {
        if (b.classList.contains("is-loading")) { e.preventDefault(); return; }
        clearServer();
        var wrong = check(b.dataset.needs.split(" ").map(function (id) { return document.getElementById(id); }));
        if (wrong.length) { stop(e, wrong); return; }
        if (b.type === "submit") send(b, e);
      });
    });

    var agree = all(box, "[data-agree]"), agreeAll = box.querySelector("[data-agree-all]");
    if (agree.length && submit) {
      var sync = function () {
        var n = agree.filter(function (c) { return c.checked; }).length;
        submit.disabled = n < agree.length;
        if (agreeAll) agreeAll.checked = n === agree.length;
      };
      agree.forEach(function (c) { c.addEventListener("change", sync); });
      if (agreeAll) agreeAll.addEventListener("change", function () { agree.forEach(function (c) { c.checked = agreeAll.checked; }); sync(); });
      sync();
      window.addEventListener("pageshow", sync); /* 뒤로 가기로 돌아오면 브라우저가 되살린 체크에 맞춘다 */
    }

    if (!submit) return;
    submit.addEventListener("click", function (e) {
      if (submit.classList.contains("is-loading")) { e.preventDefault(); return; }
      clearServer();
      var wrong = check(fields);
      if (wrong.length) { stop(e, wrong); return; }
      all(box, ".field-wrap--password").forEach(function (w) { w.hidePassword(); });
      send(submit, e);
    });
    /* 다른 검사(기존 사이트의 onsubmit 등)가 전송을 취소했거나, 뒤로 가기로 돌아왔을 때 「처리 중」이 남지 않게 */
    var idle = function () { needs.concat(submit).forEach(function (b) { busy(b, false); }); };
    if (submit.form) submit.form.addEventListener("submit", function (e) { setTimeout(function () { if (e.defaultPrevented) idle(); }, 0); });
    window.addEventListener("pageshow", idle);
  });
})();
