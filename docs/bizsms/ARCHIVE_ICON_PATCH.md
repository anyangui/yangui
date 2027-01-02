# 99_Archive 「Code」 레이어 — 결제수단 아이콘 변경 붙여넣기용

Figma 도구(Plugin API)로는 `99_Archive`의 `Code` 레이어(CODE_INSTANCE) 안쪽 소스를 읽거나 고칠 수 없습니다
(노출된 속성이 이름·위치·크기뿐). Figma에서 직접 열어 아래 3가지를 같은 방식으로 바꾸면 원본 프로토타입에도 반영됩니다.
저장소 코드(`bizsms-icons.jsx`, `bizsms-frames-b.jsx`)와 원본 claude.ai 디자인은 이미 같은 내용으로 수정되어 있습니다.

## 1) 아이콘 경로 추가 (`bizsms-icons.jsx`, `creditcard:` 줄 바로 아래)

```js
bank:  ['M3 21h18','M5 10v8','M9.5 10v8','M14.5 10v8','M19 10v8','M3 10l9-6.5 9 6.5z'],
passbook:['M5 3h13a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5z','M9 3v18','M14.5 7.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 0 0 0-5z','M12.5 16h4'],
passbookMove:['M3 5h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3z','M6.5 5v16','M9 11h3','M9 15h3','M17.5 9H22','M20 7l2 2-2 2','M22 16h-4.5','M19.5 14l-2 2 2 2'],
bankbook:['M3 8v10a2 2 0 0 0 2 2h14','M6 4h14a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z','M6 7.5h15v2.5H6z','M13 14h5'],
smartphone:['M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z','M8.5 5h7v11h-7z','M12 19h.01'],
```

## 2) 요금충전 `METHODS` 와 이용안내 아이콘 이름 (`bizsms-frames-b.jsx`)

- 가상계좌 `creditcard` → `passbook`
- 전용계좌 `file` → `bankbook`
- 휴대폰결제 `phone` → `smartphone`
- 계좌이체 `book2` → `passbookMove`
- 이용안내 「전용계좌 발급」 `file` → `bankbook`, 「계좌 입금」 `creditcard` → `passbook`

## 3) 결제수단 카드 레이아웃 (같은 파일, `METHODS.map` 안 `<button>`)

- `"group relative flex items-center gap-3 py-3 px-3.5 rounded-xl ..."` → `"group relative flex flex-col items-center justify-center gap-2 py-4 px-2 rounded-xl ..."`
- 그 안의 `<div className="min-w-0 text-left">` → `text-center`
