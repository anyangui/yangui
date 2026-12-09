# Figma 페이지 구성 ↔ 디자인 프레임 매핑

토큰은 `design-tokens.json` (bizsms-unify.css, index.html의 Tailwind 설정에서 추출). Figma Variables 또는 Tokens Studio 플러그인으로 가져올 수 있다.
기본 폰트는 Noto Sans KR, 숫자는 Inter. 카드 20 / 박스 14 / 컨트롤 12 라운드.

| Figma 페이지 | 내용 | 디자인 프레임 (screen-inventory.csv의 frame 번호) |
|---|---|---|
| 00_Foundations | Colors, Typography, Spacing, Radius, Shadows, Icons | 토큰 JSON, `bizsms-icons.jsx` |
| 01_Components | Button, Input, Select, Checkbox, Tab, Table, Pagination, Modal, Toast, Header, Sidebar, Footer | `bizsms-chrome.jsx`, `bizsms-unify.css` |
| 02_Public | Landing, Service, Pricing, 고객센터, Login, Signup | 2 · 3 · 4 · 5 · 6 · 7 · 9 · 10 · 11 · 12 · 13 · 45(약관) |
| 03_Dashboard | Dashboard Home, 문자 발송, 주소록, 전송결과, 예약, 결제, 마이페이지 | 8 · 14–44 (41 대시보드, 16·17 발송, 18·28·29·42 주소록, 25·26·43 결과, 27 예약, 19–24·39 결제/내역, 34–38·40 마이페이지) |
| 04_Responsive | Tablet / Mobile | 각 화면의 태블릿·모바일 (코드에 반응형 CSS 있음, index.html 하단) |
| 05_Prototype | Login Flow, Send Message Flow, Payment Flow | 5→41, 16→25, 24→23→22 |

## 주의
- 이 환경에서는 Figma 커넥터가 연결되지 않아 파일을 직접 만들거나 수정하지 못했다. 위 표는 사람이 Figma에서 만들 때의 기준이다.
- 기존 Figma 파일의 `99_Archive`(Code 레이어)는 보존한다.
- 반복되는 UI(버튼, 표 헤더, 사이드바 항목)는 컴포넌트 + Auto layout로 만든다. HTML 자동 변환 결과는 초안으로만 쓴다.
