/* 로그인 · 찾기 · 회원가입 화면 공통 동작.
 *   비밀번호 보기/숨기기   .field-wrap--password 안에 눈 버튼을 넣는다
 *   빈 칸 확인            [data-auth-form] 안에서 [data-auth-submit]을 누를 때 data-required 칸이 비었으면 보내지 않고 안내한다(S-1)
 *   서버 오류             [data-server-error]에 글자가 있으면 입력 칸을 오류 모양으로 바꾼다(S-2). 다시 입력하면 지운다
 * 빈 칸만 확인한다. 아이디·비밀번호가 맞는지는 서버가 판단하고, 입력값은 이 파일이 저장하거나 보내지 않는다. */
(function () {
  "use strict";
  var EYE = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.333 8S3.733 3.333 8 3.333 14.667 8 14.667 8 12.267 12.667 8 12.667 1.333 8 1.333 8z"/><circle cx="8" cy="8" r="2"/><path class="slash" d="M2.5 13.5l11-11"/></svg>';

  document.querySelectorAll(".field-wrap--password").forEach(function (wrap) {
    var input = wrap.querySelector("input"), eye = document.createElement("button");
    eye.type = "button"; eye.className = "password-eye"; eye.innerHTML = EYE;
    eye.setAttribute("aria-label", "비밀번호 보기"); eye.setAttribute("aria-pressed", "false");
    function show(on) { input.type = on ? "text" : "password"; eye.setAttribute("aria-pressed", String(on)); }
    eye.addEventListener("click", function () { show(input.type === "password"); });
    wrap.append(eye);
    /* 보낼 때는 다시 숨긴다: 브라우저가 비밀번호를 일반 글자로 기억하지 않게 */
    wrap.hidePassword = function () { show(false); };
  });

  document.querySelectorAll("[data-auth-form]").forEach(function (box) {
    var fields = Array.prototype.slice.call(box.querySelectorAll("[data-required]"));
    var submit = box.querySelector("[data-auth-submit]"), server = box.querySelector("[data-server-error]");
    var msgOf = function (f) { return document.getElementById(f.dataset.required); };

    function mark(field, id) {
      if (id) { field.setAttribute("aria-invalid", "true"); field.setAttribute("aria-describedby", id); }
      else { field.removeAttribute("aria-invalid"); field.removeAttribute("aria-describedby"); }
    }

    function busy(on) {
      submit.classList.toggle("is-loading", on);
      if (on) submit.setAttribute("aria-busy", "true"); else submit.removeAttribute("aria-busy");
    }

    if (server) {
      server.textContent = server.textContent.trim();
      if (server.textContent) {
        server.id = server.id || "auth-server-error";
        server.setAttribute("role", "alert");
        fields.forEach(function (f) { mark(f, server.id); });
        /* 아이디가 남아 있으면 비밀번호부터 다시 치면 된다 */
        (fields.filter(function (f) { return !f.value; })[0] || fields[fields.length - 1]).focus();
      }
    }

    fields.forEach(function (f) {
      f.addEventListener("input", function () {
        if (server && server.textContent) { server.textContent = ""; fields.forEach(function (x) { mark(x); }); }
        if (f.value) { msgOf(f).hidden = true; mark(f); }
      });
      /* 한 페이지에 폼이 하나인 ASP.NET에서 Enter가 다른 버튼을 누르지 않게 */
      f.addEventListener("keydown", function (e) {
        if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); submit.click(); }
      });
    });

    submit.addEventListener("click", function (e) {
      if (submit.classList.contains("is-loading")) { e.preventDefault(); return; }
      if (server && server.textContent) { server.textContent = ""; fields.forEach(function (f) { mark(f); }); }
      var empty = fields.filter(function (f) {
        var bad = f.type === "password" || f.parentNode.classList.contains("field-wrap--password") ? !f.value : !f.value.trim();
        msgOf(f).hidden = !bad;
        mark(f, bad ? f.dataset.required : "");
        return bad;
      });
      if (empty.length) { e.preventDefault(); e.stopImmediatePropagation(); empty[0].focus(); return; }
      box.querySelectorAll(".field-wrap--password").forEach(function (w) { w.hidePassword(); });
      busy(true); /* 바로 켜서 빠르게 두 번 눌러도 한 번만 보낸다 */
      setTimeout(function () { if (e.defaultPrevented) busy(false); }, 0);
    });
    /* 다른 검사(기존 사이트의 onsubmit 등)가 전송을 취소했거나, 뒤로 가기로 돌아왔을 때 「처리 중」이 남지 않게 */
    if (submit.form) submit.form.addEventListener("submit", function (e) { setTimeout(function () { if (e.defaultPrevented) busy(false); }, 0); });
    window.addEventListener("pageshow", function () { busy(false); });
  });
})();
