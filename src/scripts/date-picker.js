/* BizSMS 날짜 선택 — Figma 「Date Picker」. 모양은 styles/components/patterns.css.
 *
 * <div class="date-field" data-date-picker="date" data-min="today">
 *   <span class="field-wrap field-wrap--date"><input class="input input--l" placeholder="2026.12.24" aria-label="예약일"></span>
 * </div>
 *   data-date-picker  date(하루) · datetime(하루 + 시·분) · range(시작·끝, 입력 칸 두 개)
 *   data-min, data-max  고를 수 있는 처음·마지막 날. "today" 또는 "2026.12.01"
 *   data-min-minutes    datetime에서 지금부터 몇 분 뒤부터 고를 수 있는지(기본 0). data-min="today"와 함께 쓴다
 *   datetime에서 시간 칸을 따로 두려면 두 번째 <input data-date-time>을 넣는다(날짜와 시간이 나뉘어 들어간다)
 *   data-minute-step    분 간격(기본 10). 운영 확인 OPS-16
 *   data-format         입력 칸에 넣을 모양(기본 "yyyy.mm.dd", 요일은 w). 서버가 받는 모양이 다르면 여기만 바꾼다
 * 직접 쳐도 되고(2026.12.24 · 2026-12-24 · 20261224), 「적용」을 누르면 값이 들어가고 input·change 이벤트가 난다.
 * 기간 버튼: 같은 .filter-bar 안의 <button data-period="7"> → 오늘까지 7일, data-period="+30" → 오늘부터 30일. */
(function () {
  "use strict";
  var WEEK = ["일", "월", "화", "수", "목", "금", "토"];
  var uid = 0, opened = null;

  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var today = function () { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
  var addDays = function (d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); };
  var same = function (a, b) { return !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); };
  var short = function (d) { return pad(d.getMonth() + 1) + "." + pad(d.getDate()); };
  /* 달을 옮길 때 31일 → 30일처럼 그 달에 없는 날은 마지막 날로 */
  var addMonths = function (d, n) {
    var last = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
    return new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), last));
  };

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    if (tag === "button") e.type = "button";
    return e;
  }

  function Picker(root) {
    var self = this;
    this.root = root;
    this.mode = root.dataset.datePicker || "date";
    this.format = root.dataset.format || "yyyy.mm.dd";
    this.step = Math.min(60, Math.max(1, parseInt(root.dataset.minuteStep, 10) || 10));
    this.inputs = Array.prototype.slice.call(root.querySelectorAll("input"), 0, this.mode === "range" ? 2 : 1);
    if (this.inputs.length < (this.mode === "range" ? 2 : 1)) return;
    this.wait = parseInt(root.dataset.minMinutes, 10) || 0;
    this.time = this.mode === "datetime" ? root.querySelector("input[data-date-time]") : null;
    root.datePicker = this;
    this.id = "date-panel-" + (++uid);
    this.build();
    if (this.time) {
      this.time.autocomplete = "off";
      if (window.matchMedia("(pointer: coarse)").matches) this.time.inputMode = "none";
      this.time.addEventListener("click", function () { if (opened !== self) self.open(0, false); });
      this.time.addEventListener("change", function () { if (!self.writing) self.typed(0); });
    }
    this.inputs.forEach(function (input, i) {
      input.autocomplete = "off";
      /* 손가락으로 누를 때는 자판 대신 달력만 뜨게 */
      if (window.matchMedia("(pointer: coarse)").matches) input.inputMode = "none";
      var btn = el("button", "date-open");
      btn.setAttribute("aria-label", (input.getAttribute("aria-label") || (input.labels && input.labels[0] && input.labels[0].textContent.replace("*", "").trim()) || "날짜") + " 달력 열기");
      btn.setAttribute("aria-haspopup", "dialog");
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-controls", self.id);
      btn.disabled = input.disabled || input.readOnly;
      input.after(btn);
      btn.addEventListener("click", function () { if (opened === self) self.close(true); else self.open(i, true); });
      input.addEventListener("click", function () { if (!input.readOnly && opened !== self) self.open(i, false); });
      input.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown" && !input.readOnly) { e.preventDefault(); self.open(i, true); }
      });
      input.addEventListener("change", function () { if (!self.writing) self.typed(i); });
    });
  }

  Picker.prototype.limit = function (name) {
    var v = this.root.dataset[name];
    return !v ? null : v === "today" ? today() : (this.parse(v) || {}).date || null;
  };

  /* "2026.12.24 14:30" → { date, h, m }. 없는 날짜(2월 30일)는 null */
  Picker.prototype.parse = function (text) {
    var order = this.format.toLowerCase().replace(/[^ymd]+/g, " ").trim().split(" ").map(function (s) { return s[0]; }).join("");
    var m, y, mo, d, t = String(text || "").replace(/\s*\([일월화수목금토]\)/, "").trim();
    var time = /\s+(\d{1,2}):(\d{2})$/.exec(t);
    if (time) t = t.slice(0, time.index);
    if ((m = /^(\d{4})\D?(\d{1,2})\D(\d{1,2})\.?$/.exec(t)) || (m = /^(\d{4})(\d{2})(\d{2})$/.exec(t))) { y = +m[1]; mo = +m[2]; d = +m[3]; }
    else if ((m = /^(\d{1,2})\D(\d{1,2})\D(\d{4})$/.exec(t)) && order !== "ymd") { y = +m[3]; mo = order === "dmy" ? +m[2] : +m[1]; d = order === "dmy" ? +m[1] : +m[2]; }
    else return null;
    var date = new Date(y, mo - 1, d);
    if (date.getMonth() !== mo - 1 || date.getDate() !== d) return null;
    if (time && (+time[1] > 23 || +time[2] > 59)) return null;
    return { date: date, h: time ? +time[1] : null, m: time ? +time[2] : null };
  };

  Picker.prototype.text = function (d) {
    return this.format.replace(/yyyy/i, d.getFullYear()).replace(/mm/i, pad(d.getMonth() + 1)).replace(/dd/i, pad(d.getDate())).replace("w", WEEK[d.getDay()]);
  };

  /* 입력 칸의 값. 시간 칸이 따로 있으면 「날짜 시간」으로 이어서 읽는다 */
  Picker.prototype.value = function (i) { return this.inputs[i].value.trim() + (this.time && this.inputs[i].value.trim() && this.time.value.trim() ? " " + this.time.value.trim() : ""); };

  Picker.prototype.allowed = function (d) {
    var min = this.limit("min"), max = this.limit("max");
    return !(min && d < min) && !(max && d > max);
  };

  Picker.prototype.build = function () {
    var self = this, p = this.panel = el("div", "date-panel");
    p.id = this.id; p.hidden = true;
    p.setAttribute("role", "dialog");
    p.setAttribute("aria-label", this.mode === "range" ? "기간 선택" : "날짜 선택");

    var head = el("div", "date-head");
    this.prev = el("button", "date-nav"); this.prev.setAttribute("aria-label", "이전 달");
    this.next = el("button", "date-nav date-nav--next"); this.next.setAttribute("aria-label", "다음 달");
    this.month = el("span", "date-month"); this.month.setAttribute("aria-live", "polite");
    this.prev.addEventListener("click", function () { self.turn(-1); });
    this.next.addEventListener("click", function () { self.turn(1); });
    head.append(this.prev, this.month, this.next);

    var week = el("div", "date-week"); week.setAttribute("aria-hidden", "true");
    WEEK.forEach(function (w) { week.append(el("span", "", w)); });

    this.grid = el("div", "date-grid");
    this.grid.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (b) self.pick(new Date(+b.dataset.t), true);
    });
    this.grid.addEventListener("keydown", function (e) { self.keys(e); });
    p.append(head, week, this.grid);

    if (this.mode === "datetime") {
      var time = el("div", "date-time");
      time.innerHTML = '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.167" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="5.25"/><path d="M7 4.083V7l1.75 1.167"/></svg><span>시간</span>';
      this.hour = this.timeSelect("시", 24, 1); this.minute = this.timeSelect("분", 60, this.step);
      time.append(this.hour.parentNode, this.minute.parentNode);
      p.append(time);
    }

    var foot = el("div", "date-foot");
    this.summary = el("span", "date-summary"); this.summary.setAttribute("role", "status");
    this.cancel = el("button", "btn btn--secondary btn--s", "취소");
    this.apply = el("button", "btn btn--primary btn--s", "적용");
    this.cancel.addEventListener("click", function () { self.close(true); });
    this.apply.addEventListener("click", function () { self.commit(); });
    foot.append(this.summary, this.cancel, this.apply);
    p.append(foot);
    p.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); self.close(true); }
    });
    this.root.append(p);
  };

  Picker.prototype.timeSelect = function (unit, end, step) {
    var self = this, wrap = el("span", "field-wrap field-wrap--select"), s = el("select", "select select--s");
    s.setAttribute("aria-label", unit);
    for (var i = 0; i < end; i += step) { var o = el("option", "", pad(i) + unit); o.value = i; s.append(o); }
    s.addEventListener("change", function () { self.draw(); });
    wrap.append(s);
    return s;
  };

  Picker.prototype.open = function (index, focusDay) {
    if (opened && opened !== this) opened.close(false);
    var a = this.parse(this.value(0)), b = this.inputs[1] && this.parse(this.inputs[1].value);
    this.index = index;
    this.start = a && a.date; this.end = b && b.date;
    if (this.end && (!this.start || this.end < this.start)) this.end = null;
    var min = this.limit("min"), max = this.limit("max"), base = (index === 1 && this.end) || this.start || today();
    this.cursor = min && base < min ? min : max && base > max ? max : base;
    if (this.mode === "datetime") {
      var now = new Date(Date.now() + this.wait * 60000), next = Math.ceil((now.getMinutes() + 1) / this.step) * this.step;
      this.hour.value = a && a.h != null ? a.h : (now.getHours() + (next >= 60 ? 1 : 0)) % 24;
      this.setMinute(a && a.m != null ? a.m : next >= 60 ? 0 : next);
    }
    this.panel.hidden = false;
    opened = this;
    this.expanded(true);
    this.draw();
    this.place();
    if (focusDay) this.focusDay();
  };

  /* 서버에서 온 14:35처럼 간격에 안 맞는 분도 그대로 보여 준다 */
  Picker.prototype.setMinute = function (m) {
    var list = Array.prototype.slice.call(this.minute.options);
    list.forEach(function (o) { if (o.dataset.extra) o.remove(); });
    if (!list.some(function (o) { return +o.value === m && !o.dataset.extra; })) {
      var o = el("option", "", pad(m) + "분"); o.value = m; o.dataset.extra = "1";
      this.minute.append(o);
    }
    this.minute.value = m;
  };

  /* 아래 자리가 모자라면 위로, 오른쪽으로 넘치면 왼쪽으로 */
  Picker.prototype.place = function () {
    var p = this.panel, box = this.inputs[this.index].closest(".field-wrap") || this.inputs[this.index], root = this.root.getBoundingClientRect(), b = box.getBoundingClientRect();
    var w = p.offsetWidth, h = p.offsetHeight, vw = document.documentElement.clientWidth;
    var left = Math.max(4, Math.min(b.left, vw - w - 4));
    var up = b.bottom + 8 + h > window.innerHeight && b.top - 8 - h >= 0;
    p.style.left = left - root.left + "px";
    p.style.top = (up ? b.top - 8 - h : b.bottom + 8) - root.top + "px";
  };

  Picker.prototype.expanded = function (on) {
    this.root.querySelectorAll(".date-open").forEach(function (b) { b.setAttribute("aria-expanded", String(on)); });
  };

  Picker.prototype.close = function (focus) {
    if (this.panel.hidden) return;
    this.panel.hidden = true;
    if (opened === this) opened = null;
    this.expanded(false);
    if (focus) this.inputs[this.index].parentNode.querySelector(".date-open").focus();
  };

  Picker.prototype.turn = function (n) { this.cursor = addMonths(this.cursor, n); this.draw(); };

  Picker.prototype.draw = function () {
    var c = this.cursor, y = c.getFullYear(), m = c.getMonth(), first = new Date(y, m, 1), now = today(), min = this.limit("min"), max = this.limit("max");
    this.month.textContent = y + "년 " + (m + 1) + "월";
    this.prev.disabled = !!min && first <= min;
    this.next.disabled = !!max && new Date(y, m + 1, 1) > max;
    var focusable = null, cells = [];
    for (var i = 0; i < 42; i++) {
      var d = new Date(y, m, 1 - first.getDay() + i);
      if (d.getMonth() !== m) { var out = el("span", "date-cell is-outside", d.getDate()); out.setAttribute("aria-hidden", "true"); cells.push(out); continue; }
      var b = el("button", "date-cell", d.getDate()), on = same(d, this.start) || same(d, this.end);
      if (d.getDay() === 0) b.classList.add("is-sun");
      if (d.getDay() === 6) b.classList.add("is-sat");
      if (this.start && this.end && d > this.start && d < this.end) b.classList.add("is-in-range");
      if (same(d, now)) b.setAttribute("aria-current", "date");
      b.disabled = !this.allowed(d);
      b.dataset.t = +d;
      b.tabIndex = -1;
      b.setAttribute("aria-pressed", String(on));
      b.setAttribute("aria-label", (m + 1) + "월 " + d.getDate() + "일 " + WEEK[d.getDay()] + "요일");
      if (!b.disabled && (same(d, c) || !focusable)) focusable = b;
      cells.push(b);
    }
    if (focusable) focusable.tabIndex = 0;
    this.grid.replaceChildren.apply(this.grid, cells);

    var label = "", late = false, s = this.start, e = this.end, day = function (d) { return short(d) + " (" + WEEK[d.getDay()] + ")"; };
    if (this.mode === "range") {
      if (s && e) label = short(s) + " ~ " + short(e) + " (" + (Math.round((e - s) / 864e5) + 1) + "일)";
      else label = s ? short(s) + " ~ 끝나는 날을 고르세요" : "시작하는 날을 고르세요";
    } else if (!s) label = "날짜를 고르세요";
    else if (this.mode === "datetime") {
      label = day(s) + " " + pad(+this.hour.value) + ":" + pad(+this.minute.value);
      late = this.root.dataset.min === "today" && new Date(s.getFullYear(), s.getMonth(), s.getDate(), +this.hour.value, +this.minute.value) <= new Date(Date.now() + this.wait * 60000);
      if (late) label = this.wait ? "지금부터 " + this.wait + "분 뒤부터 고를 수 있어요" : "이미 지난 시간입니다";
    } else label = day(s);
    this.summary.textContent = label;
    this.summary.classList.toggle("is-error", late);
    this.apply.disabled = late || !s || !this.allowed(s) || (this.mode === "range" && (!e || !this.allowed(e)));
  };

  Picker.prototype.focusDay = function () { var b = this.grid.querySelector('button[tabindex="0"]'); (b || this.cancel).focus(); };

  Picker.prototype.pick = function (d, focus) {
    this.cursor = d;
    if (this.mode === "range") {
      if (!this.start || this.end) { this.start = d; this.end = null; }
      else if (d < this.start) this.start = d;
      else this.end = d;
    } else this.start = d;
    this.draw();
    if (focus) this.focusDay();
  };

  Picker.prototype.keys = function (e) {
    var c = this.cursor, to = null, b = e.target.closest("button");
    if (!b) return;
    c = new Date(+b.dataset.t);
    switch (e.key) {
      case "ArrowLeft": to = addDays(c, -1); break;
      case "ArrowRight": to = addDays(c, 1); break;
      case "ArrowUp": to = addDays(c, -7); break;
      case "ArrowDown": to = addDays(c, 7); break;
      case "Home": to = addDays(c, -c.getDay()); break;
      case "End": to = addDays(c, 6 - c.getDay()); break;
      case "PageUp": to = addMonths(c, -1); break;
      case "PageDown": to = addMonths(c, 1); break;
      default: return;
    }
    e.preventDefault();
    var min = this.limit("min"), max = this.limit("max");
    if (min && to < min) to = min;
    if (max && to > max) to = max;
    this.cursor = to;
    this.draw();
    this.focusDay();
  };

  Picker.prototype.write = function (values) {
    var self = this;
    this.writing = true;
    this.inputs.concat(this.time || []).forEach(function (input, i) {
      if (input.value === values[i]) return;
      input.value = values[i];
      input.removeAttribute("aria-invalid");
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
    });
    self.writing = false;
  };

  Picker.prototype.commit = function () {
    var v = [this.text(this.start)];
    if (this.mode === "datetime") {
      var hm = pad(+this.hour.value) + ":" + pad(+this.minute.value);
      if (this.time) v.push(hm); else v[0] += " " + hm;
    }
    if (this.mode === "range") { v.push(this.text(this.end)); this.clearPeriod(); }
    this.close(true);
    this.write(v);
  };

  /* 직접 친 값: 읽을 수 있으면 모양을 맞추고, 아니면 오류로 표시(값은 지우지 않는다) */
  Picker.prototype.typed = function (i) {
    var input = this.inputs[i], v = this.value(i), r = this.parse(v), time = this.time, other;
    var bad = !!v && (!r || !this.allowed(r.date) || (this.mode === "datetime" && r.h == null && !(time && !time.value.trim())));
    if (r && !bad) {
      input.value = this.text(r.date) + (this.mode === "datetime" && !time ? " " + pad(r.h) + ":" + pad(r.m) : "");
      if (time && r.h != null) time.value = pad(r.h) + ":" + pad(r.m);
      if (this.mode === "range") {
        other = this.parse(this.inputs[1 - i].value);
        if (other && (i === 0 ? r.date > other.date : r.date < other.date)) bad = true;
      }
    }
    if (time) time.removeAttribute("aria-invalid");
    if (bad) input.setAttribute("aria-invalid", "true");
    else this.inputs.forEach(function (x) { if (x === input || (other && !bad)) x.removeAttribute("aria-invalid"); });
    this.clearPeriod();
    if (opened === this && r && !bad) this.open(i, false);
  };

  Picker.prototype.clearPeriod = function () {
    var bar = this.root.closest(".filter-bar");
    if (bar) bar.querySelectorAll("[data-period][aria-pressed]").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
  };

  document.addEventListener("pointerdown", function (e) { if (opened && !opened.root.contains(e.target)) opened.close(false); });
  document.addEventListener("focusin", function (e) { if (opened && !opened.root.contains(e.target)) opened.close(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && opened) { e.preventDefault(); opened.close(true); }
  });
  window.addEventListener("resize", function () { if (opened) opened.place(); });

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-period]"), bar = b && b.closest(".filter-bar"), root = bar && bar.querySelector('[data-date-picker="range"]');
    if (!root || !root.datePicker) return;
    var n = Math.abs(parseInt(b.dataset.period, 10)) || 1, t = today(), p = root.datePicker, fwd = b.dataset.period.trim()[0] === "+";
    p.close(false);
    p.write(fwd ? [p.text(t), p.text(addDays(t, n - 1))] : [p.text(addDays(t, 1 - n)), p.text(t)]);
    bar.querySelectorAll("[data-period]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
  });

  function init(scope) {
    (scope || document).querySelectorAll("[data-date-picker]").forEach(function (r) { if (!r.datePicker) new Picker(r); });
  }
  init();
  window.BizDatePicker = { init: init }; /* 화면 일부를 새로 그린 뒤(UpdatePanel 등) 다시 부른다 */
})();
