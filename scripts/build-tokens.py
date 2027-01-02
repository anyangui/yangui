#!/usr/bin/env python3
"""디자인 토큰 JSON → CSS 변환.

기준: docs/bizsms/design-tokens.json (Figma 변수·글자 스타일·효과 스타일에서 뽑은 값, Figma가 기준)
결과: src/styles/tokens.css  (사이트에서 쓰는 파일)
      docs/bizsms/design-tokens.css (같은 내용, 문서용 사본)

토큰을 바꿀 때는 JSON만 고치고 이 스크립트를 다시 돌린다:
    python3 scripts/build-tokens.py
CSS 파일을 손으로 고치지 않는다.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "docs/bizsms/design-tokens.json"
OUTS = [ROOT / "src/styles/tokens.css", ROOT / "docs/bizsms/design-tokens.css"]

# 화면 기본 글자 스타일 → 짧은 클래스 이름 (예전 .t-* 이름 그대로 유지)
CORE_CLASSES = {
    "Display / 32 Bold": "t-display",
    "Heading 1 / 28 Bold": "t-h1",
    "Heading 2 / 22 Bold": "t-h2",
    "Heading 3 / 18 Bold": "t-h3",
    "Body L / 16 Regular": "t-body-l",
    "Body L / 16 Bold": "t-body-l-bold",
    "Body / 14 Regular": "t-body",
    "Body / 14 Medium": "t-body-medium",
    "Caption / 12 Regular": "t-caption",
    "Button / 15 Bold": "t-button",
    "1105 / Control / Regular 14": "t-control",
    "1105 / Control / Bold 15": "t-control-bold",
    "Hero / 64 Bold": "t-hero",
    "Lead / 18 Regular": "t-lead",
    "Title / 43 Bold": "t-title",
    "KPI / 40 Bold": "t-kpi",
    "CTA / 56 Bold": "t-cta",
}
WEIGHTS = {"regular": 400, "medium": 500, "bold": 700}


def tokens(node, path=()):
    """$value를 가진 토큰을 (경로, 토큰) 으로 차례로 돌려준다."""
    for key, val in node.items():
        if key.startswith("$") or not isinstance(val, dict):
            continue
        if "$value" in val:
            yield path + (key,), val
        else:
            yield from tokens(val, path + (key,))


def css_name(path, tok):
    return tok.get("$extensions", {}).get("css") or "--" + "-".join(path)


def ref(value, data):
    """{color.brand.primary} 같은 참조 → var(--color-brand-primary)."""
    def sub(m):
        node = data
        parts = m.group(1).split(".")
        for p in parts:
            node = node[p]
        return f"var({css_name(tuple(parts), node)})"
    return re.sub(r"\{([^}]+)\}", sub, value) if isinstance(value, str) else value


def comment(tok):
    d = tok.get("$description")
    return f" /* {d} */" if d else ""


def line_height(v):
    if v in (None, "auto", "AUTO", "normal"):
        return "1.2"  # Figma 「Auto」 = 글자 크기의 약 1.2배. CSS normal은 Noto Sans KR에서 약 1.45배라 칸이 커진다
    if v.endswith("%"):
        return f"{float(v[:-1]) / 100:g}"
    return v


def letter_spacing(v):
    if v in (None, "0", "0px", "0%"):
        return None
    if v.endswith("%"):
        return f"{float(v[:-1]) / 100:g}em"
    return v


def text_class(name):
    """'Text / 13 Medium / 행간 140%' → 't-text-13-medium-lh140p'."""
    s = name.lower().replace("행간 ", "lh").replace("문단 ", "p").replace("%", "p")
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return "t-" + s


def build(data):
    out = [
        "/* BizSMS 디자인 토큰 — 자동 생성 파일, 손으로 고치지 마세요.",
        " * 기준: docs/bizsms/design-tokens.json (Figma 변수·글자·효과 스타일과 1:1, 값이 다르면 Figma가 기준)",
        " * 다시 만들기: python3 scripts/build-tokens.py",
        " * 이름 규칙: Figma `color/brand/primary` → CSS `--color-brand-primary` */",
        "",
        ":root {",
    ]
    counts = {}

    def section(title, key):
        out.append(f"  /* {title} */")
        n = 0
        for path, tok in tokens(data[key], (key,)):
            out.append(f"  {css_name(path, tok)}: {ref(tok['$value'], data)};{comment(tok)}")
            n += 1
        counts[key] = n

    section("색", "color")
    section("간격", "space")
    section("모서리", "radius")
    section("레이아웃 (거터는 아래 @media에서 태블릿 24 · 모바일 16)", "layout")

    out.append("  /* 아이콘 선 색 (Figma 「BizSMS / Icon Tone」 모드) */")
    n = 0
    for path, tok in tokens(data["iconTone"], ("icon-tone",)):
        out.append(f"  --{'-'.join(path)}: {ref(tok['$value'], data)};")
        n += 1
    counts["iconTone"] = n

    out.append("  /* 그림자·포커스 (Figma 효과 스타일) */")
    n = 0
    for path, tok in tokens(data["shadow"], ("shadow",)):
        v = tok["$value"]
        out.append(f"  {css_name(path, tok)}: {v['offsetX']} {v['offsetY']} {v['blur']} {v['spread']} {v['color']};{comment(tok)}")
        n += 1
    counts["shadow"] = n

    out.append("  /* 글꼴 */")
    for path, tok in tokens(data["font"]["family"], ("font",)):
        fams = ", ".join(f"'{f}'" if " " in f else f for f in tok["$value"])
        out.append(f"  {css_name(path, tok)}: {fams};{comment(tok)}")
    for name, w in WEIGHTS.items():
        out.append(f"  --font-weight-{name}: {w};")
    out.append("}")
    out.append("")

    bp = data["breakpoint"]
    out += [
        f"/* 반응형 기준: 태블릿 ≤{bp['tablet']['$value']} (Figma 834) · 모바일 ≤{bp['mobile']['$value']} (Figma 390) */",
        f"@media (max-width: {bp['tablet']['$value']}) {{ :root {{ --layout-gutter: 24px; }} }}",
        f"@media (max-width: {bp['mobile']['$value']}) {{ :root {{ --layout-gutter: 16px; }} }}",
        "",
    ]

    typo = data["typography"]
    seen = {}

    def rule(cls, name, tok):
        v = tok["$value"]
        fam = ref(v.get("fontFamily", "{font.family.sans}"), data)
        decl = [f"font-family: {fam}", f"font-size: {v['fontSize']}",
                f"line-height: {line_height(v.get('lineHeight'))}", f"font-weight: {v['fontWeight']}"]
        ls = letter_spacing(v.get("letterSpacing"))
        if ls:
            decl.append(f"letter-spacing: {ls}")
        if cls in seen:
            sys.exit(f"글자 클래스 이름이 겹칩니다: {cls} ({seen[cls]} / {name})")
        seen[cls] = name
        return f".{cls} {{ {'; '.join(decl)}; }} /* {name} */"

    out.append("/* 글자 스타일 — 화면 기본 (Figma 「BizSMS / …」, 「1105 / Control / …」) */")
    for name, cls in CORE_CLASSES.items():
        out.append(rule(cls, name, typo[name]))
    out.append("")
    out.append("/* 글자 스타일 — 화면별 세부 조합 (Figma 「BizSMS / Text / …」). 새 화면은 되도록 위 기본 스타일을 쓴다. */")
    n_text = 0
    for name, tok in typo.items():
        if name.startswith("$") or name in CORE_CLASSES:
            continue
        out.append(rule(text_class(name), name, tok))
        n_text += 1
    counts["typography"] = len(CORE_CLASSES) + n_text
    out.append("")
    return "\n".join(out), counts


def main():
    data = json.loads(SRC.read_text(encoding="utf-8"))
    css, counts = build(data)
    for p in OUTS:
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(css, encoding="utf-8")
    print("만든 파일:", ", ".join(str(p.relative_to(ROOT)) for p in OUTS))
    print("개수:", ", ".join(f"{k} {v}" for k, v in counts.items()))


if __name__ == "__main__":
    main()
