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
- Figma 파일 `BizSMS — Design System & Prototype`에 위 구조대로 구축됨 (00 Cover, 00 Foundations, 01 Components, 02 Public, 03 Dashboard, 04 Responsive, 05 Prototype, `99_Archive`는 보존).
- 브랜드 색은 #2563EB로 통일. 화면별 프레임 ID는 `screen-inventory.csv`의 `figma_frame` 열 참조.
- 기존 Figma 파일의 `99_Archive`(Code 레이어)는 보존한다.
- 반복되는 UI(버튼, 표 헤더, 사이드바 항목)는 컴포넌트 + Auto layout로 만든다. HTML 자동 변환 결과는 초안으로만 쓴다.

## 05_Prototype 흐름 (Figma 프로토타입 연결)
각 Flow 섹션에 해당 화면을 복제해 두고 클릭 동작(Dissolve 0.3s)을 연결했다. Flow 시작점은 페이지의 flow starting points에 등록됨.

| Flow | 화면 순서 | 클릭 동작 |
|---|---|---|
| Login Flow | #5 로그인 → #41 대시보드 | 「로그인 하기」 |
| Login Flow (보조) | #5 → 아이디/비밀번호 찾기(입력·결과) → 로그인, #5 → 회원가입 1단계 → 대리점 안내 팝업 → 닫기 | 「비밀번호를 잊으셨나요?」, 찾기 탭/버튼, 「회원가입」, 「대리점계정」 카드, 「닫기」/X |
| Send Message Flow | #16 일반문자 → #25 전송결과 | 「✈ 바로 발송」 |
| Payment Flow | #24 요금충전 → #23 입금대기 → #22 입금확인증 | 「가상계좌」 타일 → 목록의 「입금정보」 |

단순화한 부분(후속): 입력 검증/오류 상태, 가상계좌 발급 팝업, 입금 확인 시 대기 목록 자동 삭제. 상태 화면은 `SCREEN_SPEC.md` 핵심 흐름 명세 참조.

상태 화면 범위: 실제 시안 코드는 발송·충전 버튼이 화면 이동만 수행하므로(오류/성공 상태 없음) Send/Payment Flow에는 추가 상태 화면을 만들지 않았다. 로그인 오류는 제안안만 02. Public에 있고 Prototype에는 연결하지 않음.
