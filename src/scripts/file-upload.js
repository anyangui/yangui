/* BizSMS 파일 올리기 — Figma 「File Upload」·「File Item」. 모양은 styles/components/patterns.css.
 *
 * <div class="file-upload" data-file-upload data-max-mb="10" data-max-files="5"> … </div>   (HTML은 patterns.css의 예 그대로)
 *   허용 형식은 <input type="file" accept=".pdf,.jpg">에서 읽는다. data-max-mb · data-max-files는 서버 기준(OPS-14)과 같게 적는다.
 *
 * 고른 파일은 <input type="file"> 안에 그대로 들어 있어서 폼을 보내면(asp:FileUpload) 서버로 함께 간다. 이 파일은 서버로 보내지 않는다.
 * 여기서 하는 검사는 안내용이다. 형식·크기는 서버에서 반드시 다시 확인한다.
 * 이벤트: file-upload:change (detail.files). 따로 올리는 화면은 이때 올리고, 줄에 is-uploading · is-done · is-error를 붙인다. */
(function () {
  "use strict";
  var size = function (n) { return n >= 1048576 ? (n / 1048576).toFixed(1).replace(/\.0$/, "") + "MB" : Math.max(1, Math.round(n / 1024)) + "KB"; };

  function accepts(input, file) {
    var list = input.accept.toLowerCase().split(",").map(function (s) { return s.trim(); }).filter(Boolean);
    var name = file.name.toLowerCase(), type = file.type.toLowerCase();
    return !list.length || list.some(function (a) {
      return a[0] === "." ? name.slice(-a.length) === a : a.slice(-2) === "/*" ? type.indexOf(a.slice(0, -1)) === 0 : type === a;
    });
  }

  function setup(root) {
    var drop = root.querySelector(".file-drop"), input = root.querySelector('input[type="file"]'), list = root.querySelector(".file-list");
    if (!drop || !input || !list || root.fileUpload) return;
    root.fileUpload = true;
    var title = drop.querySelector(".file-drop-title"), titleText = title.textContent;
    var maxMb = parseFloat(root.dataset.maxMb) || 0, maxFiles = input.multiple ? parseInt(root.dataset.maxFiles, 10) || 0 : 1;
    var files = [], depth = 0;

    var msg = document.createElement("p");
    msg.className = "field-msg field-msg--error"; msg.hidden = true; msg.id = (input.id || "file-" + Math.random().toString(36).slice(2, 8)) + "-error";
    msg.innerHTML = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width=".9" stroke-linecap="round" aria-hidden="true"><circle cx="6" cy="6" r="5"/><path d="M6 6v2M6 4h0"/></svg><span role="alert"></span>';
    drop.append(msg);

    function error(text) {
      msg.lastChild.textContent = text; msg.hidden = !text;
      drop.classList.toggle("is-error", !!text);
      if (text) { input.setAttribute("aria-invalid", "true"); input.setAttribute("aria-describedby", msg.id); }
      else { input.removeAttribute("aria-invalid"); input.removeAttribute("aria-describedby"); }
    }

    /* 고른 목록을 <input>에 다시 넣는다 → 폼을 보내면 지운 파일은 빠진다 */
    function sync() {
      var dt = new DataTransfer();
      files.forEach(function (f) { dt.items.add(f); });
      input.files = dt.files;
      list.replaceChildren.apply(list, files.map(row));
      root.dispatchEvent(new CustomEvent("file-upload:change", { bubbles: true, detail: { files: files.slice() } }));
    }

    function row(file) {
      var li = document.createElement("li"), info = document.createElement("div"), name = document.createElement("span"), meta = document.createElement("span"), del = document.createElement("button"), icon = document.createElement("span");
      li.className = "file-item"; icon.className = "file-icon"; info.className = "file-info"; name.className = "file-name"; meta.className = "file-meta";
      name.textContent = name.title = file.name;
      meta.textContent = size(file.size) + " · 선택됨";
      del.type = "button"; del.className = "btn btn--link btn--xs"; del.textContent = "삭제";
      del.setAttribute("aria-label", file.name + " 삭제");
      del.addEventListener("click", function () {
        var i = files.indexOf(file);
        files.splice(i, 1); error(""); sync();
        var next = list.querySelectorAll("button")[Math.min(i, files.length - 1)];
        (next || input).focus();
      });
      info.append(name, meta); li.append(icon, info, del);
      return li;
    }

    function add(picked) {
      var why = "", ok = [];
      picked.forEach(function (f) {
        if (!accepts(input, f)) why = why || input.accept.replace(/\./g, "").split(",").map(function (s) { return s.trim(); }).join(" · ") + " 파일만 올릴 수 있습니다.";
        else if (maxMb && f.size > maxMb * 1048576) why = why || maxMb + "MB를 넘는 파일은 올릴 수 없습니다.";
        else if (!f.size) why = why || "내용이 없는 파일은 올릴 수 없습니다.";
        else if (!files.concat(ok).some(function (x) { return maxFiles !== 1 && x.name === f.name && x.size === f.size && x.lastModified === f.lastModified; })) ok.push(f);
      });
      if (maxFiles === 1) { if (ok.length > 1) why = why || "파일은 1개만 올릴 수 있습니다."; if (ok.length) files = [ok[0]]; }
      else {
        if (maxFiles && files.length + ok.length > maxFiles) { why = why || "파일은 최대 " + maxFiles + "개까지 올릴 수 있습니다."; ok = ok.slice(0, maxFiles - files.length); }
        files = files.concat(ok);
      }
      error(why);
      sync();
    }

    function drag(on) {
      drop.classList.toggle("is-dragover", on);
      title.textContent = on ? "여기에 놓으면 올라갑니다" : titleText;
    }

    input.addEventListener("change", function () { add(Array.prototype.slice.call(input.files)); });
    drop.addEventListener("dragenter", function (e) { e.preventDefault(); if (!input.disabled && ++depth === 1) drag(true); });
    drop.addEventListener("dragover", function (e) { e.preventDefault(); });
    drop.addEventListener("dragleave", function () { if (!input.disabled && depth && --depth === 0) drag(false); });
    drop.addEventListener("drop", function (e) {
      e.preventDefault(); depth = 0;
      if (input.disabled) return;
      drag(false);
      add(Array.prototype.slice.call(e.dataTransfer.files));
    });
  }

  function init(scope) { (scope || document).querySelectorAll("[data-file-upload]").forEach(setup); }
  init();
  window.BizFileUpload = { init: init };
})();
