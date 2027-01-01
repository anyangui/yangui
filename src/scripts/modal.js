/* 창(dialog.modal) 열고 닫기.  <button data-modal-open="창 id"> … <dialog class="modal" id="창 id"> … <button type="button" data-modal-close>
 * <dialog data-modal-auto>는 화면이 열릴 때 함께 연다(서버가 처리 결과를 돌려줄 때).
 * Esc 닫기, 뒤 화면 잠금, 닫은 뒤 초점 되돌리기는 브라우저가 해 준다. 창 바깥(어두운 곳)을 눌러도 닫힌다. */
(function () {
  "use strict";
  document.addEventListener("click", function (e) {
    var open = e.target.closest("[data-modal-open]"), close = e.target.closest("[data-modal-close]");
    if (open) { document.getElementById(open.dataset.modalOpen).showModal(); return; }
    if (close) { close.closest("dialog").close(); return; }
    if (e.target.matches && e.target.matches("dialog.modal[open]")) {
      var r = e.target.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close();
    }
  });
  var auto = document.querySelector("dialog.modal[data-modal-auto]");
  if (auto) auto.showModal();
})();
