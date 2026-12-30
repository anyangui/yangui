/* BizSMS 화면 틀 동작 — 모바일 메뉴 열기·닫기, 상단바 검색 열기. </body> 바로 앞에서 불러온다.
 *   [data-drawer-open]   누르면 dialog.drawer를 연다
 *   [data-drawer-close]  누르면 닫는다 (뒤 어두운 곳, Esc도 닫힘)
 *   [data-search-toggle] 누르면 aria-controls로 적은 검색칸을 열고 닫는다 */
(function () {
  var drawer = document.querySelector("dialog.drawer");
  if (drawer) {
    document.querySelectorAll("[data-drawer-open]").forEach(function (b) {
      b.addEventListener("click", function () { drawer.showModal(); });
    });
    drawer.addEventListener("click", function (e) {
      if (e.target === drawer || e.target.closest("[data-drawer-close]")) drawer.close();
    });
    // 창을 넓혀 사이드바가 보이면 메뉴를 닫는다
    window.matchMedia("(min-width: 1025px)").addEventListener("change", function (m) {
      if (m.matches && drawer.open) drawer.close();
    });
  }
  document.querySelectorAll("[data-search-toggle]").forEach(function (b) {
    var box = document.getElementById(b.getAttribute("aria-controls"));
    if (!box) return;
    b.addEventListener("click", function () {
      box.hidden = !box.hidden;
      b.setAttribute("aria-expanded", String(!box.hidden));
      if (!box.hidden) box.querySelector("input").focus();
    });
    box.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { box.hidden = true; b.setAttribute("aria-expanded", "false"); b.focus(); }
    });
  });
})();
