/* 문자 발송 화면 미리보기에 쓰는 견본 문구·연락처를 원본(bizsms-frames-b.jsx)에서 뽑아 src/partials/send-samples.json으로 만든다.
 * 실제 사이트에서는 서버가 준 목록으로 바뀌므로 이 파일은 넣지 않는다.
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
