/* 약관 원문(bizsms-legal.jsx의 TERMS·PRIVACY·SPAM)을 src/partials/*.html로 뽑는다. 문장은 바꾸지 않는다.
 * 실행: node scripts/build-legal.js  → 이어서 python3 scripts/build-pages.py */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, ".."), src = fs.readFileSync(path.join(root, "bizsms-legal.jsx"), "utf8");
const pick = (name) => {
  const from = src.indexOf(`const ${name} = {`), to = src.indexOf("\n};", from);
  if (from < 0 || to < 0) throw new Error(name + "을 찾지 못함");
  return vm.runInNewContext("(" + src.slice(src.indexOf("{", from), to + 2) + ")");
};
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const hang = (s) => /^-\s/.test(String(s).trimStart()) ? ' class="legal-item legal-item--dash"' : (/^([\u2460-\u2473]|\d+\.\s|[가-힣]\.\s)/.test(String(s).trimStart()) ? ' class="legal-item"' : "");
const line = (x) => {
  if (typeof x === "string") return `<p${hang(x)}>${esc(x)}</p>`;
  if (x.sub) return `<p class="legal-sub">${esc(x.sub)}</p>`;
  if (x.table) return `<div class="legal-table"><table><thead><tr>${x.table.h.map((c) => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${x.table.r.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  throw new Error("모르는 줄: " + JSON.stringify(x));
};
const block = (b) => {
  if (b.t === "plain") return `<p>${esc(b.x)}</p>`;
  if (b.t === "chapter") return `<h4 class="legal-chapter">${esc(b.x)}</h4>`;
  if (b.t === "art") return [`<h5 class="legal-article">${esc(b.x)}</h5>`, ...b.c.map(line)].join("\n");
  if (b.t === "snum") return [`<h4 class="legal-section">${esc(b.x)}</h4>`, ...b.c.map(line)].join("\n");
  if (b.t === "note") return `<div class="legal-note">${b.c.map((x) => `<p>${esc(x)}</p>`).join("")}</div>`;
  throw new Error("모르는 묶음: " + b.t);
};
for (const [name, file] of [["TERMS", "terms"], ["PRIVACY", "privacy"], ["SPAM", "spam"]]) {
  const doc = pick(name);
  fs.writeFileSync(path.join(root, "src/partials", file + ".html"), doc.blocks.map(block).join("\n") + "\n");
  console.log(file, doc.meta, doc.blocks.length + "묶음");
}
