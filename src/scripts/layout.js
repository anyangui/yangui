/* BizSMS 화면 틀 동작 — 모바일 메뉴, 펼침 메뉴, 상단바 검색, 메뉴 검색 결과. </body> 바로 앞에서 불러온다.
 *   [data-drawer-open]   누르면 dialog.drawer를 연다
 *   [data-drawer-close]  누르면 닫는다 (뒤 어두운 곳, Esc도 닫힘)
 *   .gnb > button        누르면 aria-controls로 적은 펼침 메뉴를 연다 (같은 메뉴·바깥·Esc로 닫힘)
 *   [data-search-toggle] 누르면 aria-controls로 적은 검색칸을 열고 닫는다
 *   [data-menu-search]   글자를 넣으면 화면에 있는 사이드바 메뉴에서 찾아 바로 아래에 보여 준다
 *                        (메뉴 링크의 data-keywords에 적은 비슷한 말로도 찾는다) */
(function () {
  var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };
  var wide = window.matchMedia("(min-width: 1025px)");

  /* ── 모바일 메뉴 ── */
  var drawer = document.querySelector("dialog.drawer");
  if (drawer) {
    each(document.querySelectorAll("[data-drawer-open]"), function (b) {
      b.addEventListener("click", function () { drawer.showModal(); });
    });
    drawer.addEventListener("click", function (e) {
      if (e.target === drawer || e.target.closest("[data-drawer-close]")) drawer.close();
    });
    // 창을 넓혀 사이드바가 보이면 메뉴를 닫는다
    wide.addEventListener("change", function (m) {
      if (m.matches && drawer.open) drawer.close();
    });
  }

  /* ── 펼침 메뉴 ── */
  each(document.querySelectorAll(".gnb"), function (gnb) {
    var tops = gnb.querySelectorAll("button[aria-controls]");
    var panel = tops.length && document.getElementById(tops[0].getAttribute("aria-controls"));
    if (!panel) return;
    var cols = panel.querySelectorAll(".mega-cols > ul");
    var now = -1;
    function show(i) { // -1이면 닫기
      now = i;
      panel.hidden = i < 0;
      each(tops, function (b, k) { b.setAttribute("aria-expanded", String(k === i)); });
      each(cols, function (c, k) { c.classList.toggle("is-open", k === i); });
    }
    each(tops, function (b, i) {
      b.addEventListener("click", function () { show(now === i ? -1 : i); });
    });
    panel.addEventListener("click", function (e) { if (e.target.closest("a")) show(-1); });
    document.addEventListener("pointerdown", function (e) {
      if (now >= 0 && !gnb.contains(e.target)) show(-1);
    });
    gnb.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && now >= 0) { tops[now].focus(); show(-1); }
    });
    // Tab으로 메뉴 밖으로 나가면 닫는다
    gnb.addEventListener("focusout", function (e) {
      if (now >= 0 && e.relatedTarget && !gnb.contains(e.relatedTarget)) show(-1);
    });
    wide.addEventListener("change", function () { if (now >= 0) show(-1); });
  });

  /* ── 상단바 검색칸 열고 닫기 ── */
  each(document.querySelectorAll("[data-search-toggle]"), function (b) {
    var box = document.getElementById(b.getAttribute("aria-controls"));
    if (!box) return;
    function toggle(open) {
      box.hidden = !open;
      b.setAttribute("aria-expanded", String(open));
      b.setAttribute("aria-label", open ? "검색 닫기" : "검색");
    }
    b.addEventListener("click", function () {
      toggle(box.hidden);
      if (!box.hidden) box.querySelector("input").focus();
    });
    box.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { toggle(false); b.focus(); }
    });
    box.addEventListener("menusearch:go", function () { toggle(false); });
  });

  /* ── 메뉴 검색 결과 ── */
  var flat = function (s) { return s.toLowerCase().replace(/\s+/g, ""); };
  var index = null;
  function menuIndex() { // 처음 검색할 때 한 번만, 화면에 있는 메뉴에서 만든다
    if (index) return index;
    index = [];
    var seen = {};
    each(document.querySelectorAll(".side-menu a, .side-links a"), function (a) {
      var label = a.textContent.trim();
      if (seen[label]) return;
      seen[label] = true;
      var top = a.closest("details");
      var group = top ? top.querySelector("summary > span").textContent.trim() : a.closest(".side-links") ? "바로가기" : "홈";
      index.push({ link: a, label: label, group: group, words: [label, group].concat((a.getAttribute("data-keywords") || "").split(" ")).map(flat) });
    });
    return index;
  }

  each(document.querySelectorAll("[data-menu-search]"), function (input, n) {
    var box = input.closest(".menu-search");
    var icon = box.querySelector(".icon");
    var list = document.createElement("div");
    var active = -1;
    list.className = "search-list";
    list.id = "search-list-" + n;
    list.hidden = true;
    box.appendChild(list);
    input.setAttribute("role", "combobox");
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-controls", list.id);
    input.setAttribute("aria-expanded", "false");

    function close() {
      list.hidden = true;
      active = -1;
      input.setAttribute("aria-expanded", "false");
      input.removeAttribute("aria-activedescendant");
    }
    function pick(i) {
      var rows = list.querySelectorAll("a");
      if (!rows.length) return;
      active = (i + rows.length) % rows.length;
      each(rows, function (r, k) { r.setAttribute("aria-selected", String(k === active)); });
      rows[active].scrollIntoView({ block: "nearest" });
      input.setAttribute("aria-activedescendant", rows[active].id);
    }
    function place() { // 아래 자리가 모자라면 위로
      list.classList.remove("is-up");
      list.style.maxHeight = "";
      var need = list.offsetHeight + 14;
      var at = input.getBoundingClientRect();
      var below = window.innerHeight - at.bottom;
      var up = need > below && at.top > below;
      list.classList.toggle("is-up", up);
      list.style.maxHeight = Math.max((up ? at.top : below) - 14, 120) + "px";
    }
    function search() {
      var q = flat(input.value);
      if (!q) return close();
      var hits = menuIndex().filter(function (m) {
        return m.words.some(function (w) { return w.indexOf(q) > -1; });
      }).slice(0, 8);
      list.textContent = "";
      active = -1;
      input.removeAttribute("aria-activedescendant");
      if (hits.length) {
        list.setAttribute("role", "listbox");
        list.setAttribute("aria-label", "메뉴 검색 결과");
      } else {
        list.setAttribute("role", "status");
        list.removeAttribute("aria-label");
      }
      hits.forEach(function (m, i) {
        var a = document.createElement("a");
        var text = document.createElement("span");
        var b = document.createElement("b");
        var small = document.createElement("small");
        a.href = m.link.getAttribute("href");
        a.id = list.id + "-" + i;
        a.tabIndex = -1;
        a.setAttribute("role", "option");
        a.setAttribute("aria-selected", "false");
        b.textContent = m.label;
        small.textContent = m.group;
        text.appendChild(b);
        text.appendChild(small);
        a.appendChild(icon.cloneNode(true));
        a.appendChild(text);
        list.appendChild(a);
      });
      if (!hits.length) {
        var p = document.createElement("p");
        p.textContent = "'" + input.value.trim() + "'에 대한 결과가 없습니다.";
        list.appendChild(p);
      }
      list.hidden = false;
      input.setAttribute("aria-expanded", String(hits.length > 0));
      place();
    }

    input.addEventListener("input", search);
    input.addEventListener("focus", search);
    input.addEventListener("keydown", function (e) {
      if (e.isComposing) return; // 한글을 조합하는 중
      if (e.key === "Enter") { // 폼 전송을 막고 고른 줄(없으면 첫 줄)로 이동
        e.preventDefault();
        var rows = list.hidden ? [] : list.querySelectorAll("a");
        if (rows.length) rows[Math.max(active, 0)].click();
      } else if (!list.hidden && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
        e.preventDefault();
        pick(e.key === "ArrowDown" ? active + 1 : active < 0 ? -1 : active - 1);
      } else if (!list.hidden && e.key === "Escape") { // 첫 Esc는 목록만 닫는다
        e.preventDefault();
        e.stopPropagation();
        close();
      } else if (e.key === "Tab") {
        close();
      }
    });
    list.addEventListener("click", function (e) {
      if (!e.target.closest("a")) return;
      input.value = "";
      close();
      input.dispatchEvent(new CustomEvent("menusearch:go", { bubbles: true }));
    });
    document.addEventListener("pointerdown", function (e) {
      if (!list.hidden && !box.contains(e.target)) close();
    });
  });
})();
