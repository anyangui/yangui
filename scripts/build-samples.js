/* 문자 발송 화면 미리보기에 쓰는 견본 문구·연락처를 원본(bizsms-frames-b.jsx)에서 뽑아 src/partials/send-samples.json으로 만든다.
 * 실제 사이트에서는 서버가 준 목록으로 바뀌므로 이 파일은 넣지 않는다.
 * 전송 결과 화면의 견본 줄은 src/partials/result-samples.json으로 만든다(문자 결과의 맨 위 네 줄은 Figma S-13, 나머지는 원본. 날짜만 옮김).
 * 실행: node scripts/build-samples.js  → 이어서 python3 scripts/build-pages.py */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, ".."), src = fs.readFileSync(path.join(root, "bizsms-frames-b.jsx"), "utf8");
const from = src.indexOf("const SAMPLE_CONTACTS"), to = src.indexOf("const SENDER_NAMES");
const d = vm.runInNewContext(src.slice(from, to) + "\n;({SAMPLE_CONTACTS,TEMPLATE_LIST,RECENT_LIST,THEME_CATS,EMOJI_LIST,mmsSampleImg})", { encodeURIComponent });
const [biz, gen] = [d.THEME_CATS["기업"], d.THEME_CATS["일반"]];
const cats = [{ key: "최근등록문자", items: [...biz[0].items, ...gen[0].items] }, ...biz.slice(1), ...gen.slice(1)];
const dir = path.join(root, "src/images/sample"); fs.mkdirSync(dir, { recursive: true });
const cards = [];
cats.forEach((c, n) => c.items.forEach((it, i) => {
  const base = { cat: c.key, title: it.title, label: it.label || it.title };
  cards.push({ ...base, type: "SMS", text: it.short }, { ...base, type: "LMS", text: it.long || it.short });
  if (n) return; /* 멀티(이미지) 견본은 최근등록문자만 */
  const file = `mms-${i + 1}.svg`;
  fs.writeFileSync(path.join(dir, file), decodeURIComponent(d.mmsSampleImg(i, it.title).split(",").slice(1).join(",")));
  cards.push({ ...base, type: "MMS", text: it.long || it.short, img: file });
}));
const out = {
  cats: cats.map((c) => c.key), cards,
  contacts: d.SAMPLE_CONTACTS.map((c) => ({ name: c.n, phone: c.p, group: c.g })),
  saved: d.TEMPLATE_LIST.map((t) => ({ title: t.t, type: t.type, text: t.m })),
  sent: d.RECENT_LIST.map((r) => ({ when: r.t, type: r.type, text: r.m, count: r.n })),
  emoji: d.EMOJI_LIST,
};
fs.writeFileSync(path.join(root, "src/partials/send-samples.json"), JSON.stringify(out, null, 1) + "\n");
console.log(out.cats.join(" · "), "| 카드", cards.length, "| 연락처", out.contacts.length, "| 저장", out.saved.length, "| 보낸", out.sent.length);

/* 전송 결과 */
const rFrom = src.indexOf("const SMS_RESULTS"), rTo = src.indexOf("/* 전송결과 공통 이용안내"), pFrom = src.indexOf("const SAMPLE_RECIPS"), pTo = src.indexOf("];", pFrom) + 2;
const r = vm.runInNewContext(src.slice(rFrom, rTo) + src.slice(pFrom, pTo) + "\n;({SMS_RESULTS,AD_RESULTS,ALIM_RESULTS,SAMPLE_RECIPS})");
const KIND = { 단문: "단문 SMS", 장문: "장문 LMS", 멀티: "멀티 MMS" }, UNIT = { 단문: 10, 장문: 36, 멀티: 100, 알림톡: 7, 친구톡: 14 };
const move = (dt, days) => new Date(Date.parse(dt.slice(0, 10)) + days * 864e5).toISOString().slice(0, 10) + dt.slice(10);
const row = (days, ad) => (x) => ({ dt: move(x.dt, days), kind: ad ? "광고 문자" : KIND[x.kind] || x.kind, title: x.title, from: x.from.replace(/^(1\d{3})(\d{4})$/, "$1-$2"), total: x.total, ok: x.success, fail: x.fail, wait: x.pending, price: UNIT[x.kind], text: x.content, tmpl: x.tmpl, fallback: x.fallback });
const top = [["2026-12-09 10:20", "단문 SMS", "12월 이벤트 안내", 1248, 1236, 10, "[비즈SMS] 12월 이벤트가 시작되었습니다. 자세한 내용은 홈페이지에서 확인해 주세요."], ["2026-12-08 15:05", "장문 LMS", "연말 감사 인사", 3520, 3498, 36, "[비즈SMS] 한 해 동안 보내 주신 성원에 감사드립니다. 새해에도 더 나은 서비스로 보답하겠습니다."], ["2026-12-07 09:30", "광고 문자", "신년 프로모션", 8000, 7951, 36, "(광고)[비즈SMS] 새해맞이 프로모션을 미리 만나 보세요. 무료수신거부 080-000-0000"], ["2026-12-05 18:00", "단문 SMS", "배송 안내", 120, 120, 10, "[비즈SMS] 주문하신 상품이 배송을 시작했습니다."]]
  .map(([dt, kind, title, total, ok, price, text]) => ({ dt, kind, title, from: "1599-8898", total, ok, fail: total - ok, wait: 0, price, text }));
const res = { sms: [...top, ...[...r.SMS_RESULTS.map(row(184)), ...r.AD_RESULTS.map(row(184, true))].sort((a, b) => (a.dt < b.dt ? 1 : -1))], alim: r.ALIM_RESULTS.map(row(189)), people: r.SAMPLE_RECIPS };
fs.writeFileSync(path.join(root, "src/partials/result-samples.json"), JSON.stringify(res, null, 1) + "\n");
console.log("문자 결과", res.sms.length, "| 알림톡", res.alim.length, "| 수신자", res.people.length);
