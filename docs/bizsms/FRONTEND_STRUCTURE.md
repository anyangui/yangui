# 프론트엔드 소스 분리 계획

현재: 브라우저에서 Babel로 컴파일하는 전역(window) 기반 JSX 프로토타입. 화면 하나가 `FrameN` 컴포넌트.
목표: 화면별 모듈로 분리, 공통 컴포넌트 추출. 백엔드는 `services/` 어댑터 뒤에 숨긴다.

```
src/
  components/   Header, Sidebar, Footer, Modal, Toast, Table, Pagination, FormControls
  layouts/      PublicLayout, DashboardLayout
  pages/
    Login/ Landing/ Dashboard/ MessageSend/ AddressBook/
    SendResults/ Reservations/ Payment/ MyPage/ Support/ Legal/
  services/     auth, messages, addressBook, payments  (mock → 기존 .aspx 어댑터)
  styles/       tokens (design-tokens.json), unify
```

## 현재 파일 → 목표 위치
| 현재 | 목표 |
|---|---|
| bizsms-chrome.jsx (헤더/사이드바/푸터 등) | components/, layouts/ |
| bizsms-landing-v3*.jsx, bizsms-service-v3.jsx | pages/Landing, pages/Service |
| bizsms-frames-a/b/c.jsx (Frame2–44) | pages/* (screen-inventory.csv 기준 분배) |
| bizsms-dashboard.jsx (41) | pages/Dashboard |
| bizsms-legal.jsx (45) | pages/Legal |
| bizsms-unify.css | styles/ |

## 규칙
- 백엔드 호출은 `services/`에서만. 화면은 mock과 실제 어댑터를 구분 없이 사용.
- 확인되지 않은 `.aspx` 경로/필드는 코드에 넣지 않는다 (TBD 유지).

## 1단계 완료: 색·글자 값 → CSS (2026-12-29)
| 파일 | 내용 |
|---|---|
| `docs/bizsms/design-tokens.json` | 기준 값. Figma 변수·글자·효과 스타일과 1:1 (Figma가 기준) |
| `scripts/build-tokens.py` | JSON → CSS 변환. 토큰을 바꾸면 JSON만 고치고 `python3 scripts/build-tokens.py` |
| `src/styles/tokens.css` | 자동 생성. CSS 변수(색 106 · 간격 18 · 모서리 5 · 레이아웃 2 · 아이콘 선 8 · 그림자 3 · 글꼴)와 글자 클래스 182개. 손으로 고치지 않음 |
| `src/styles/base.css` | 화면 공통: 글꼴·글자색·바탕·포커스 링·본문 폭(`.container`)·흰 카드(`.surface-card`)·숫자(`.num`) |
| `src/styles/preview.html` | 브라우저로 열어 색·글자·간격을 눈으로 확인하는 페이지 |

- 불러오는 순서: `tokens.css` → `base.css` → (다음 단계) 부품 CSS. ASP.NET에서는 마스터 페이지 `<head>`에 넣는다.
- 글자 클래스: 기본은 `.t-display` `.t-h1` `.t-h2` `.t-h3` `.t-body-l` `.t-body` `.t-body-medium` `.t-caption` `.t-button` (+ 랜딩 `.t-hero` `.t-lead` `.t-title` `.t-kpi` `.t-cta`, 입력 `.t-control`). Figma 「Text / 13 Medium / 행간 140%」 같은 세부 스타일은 `.t-text-13-medium-lh140p`처럼 이름이 그대로 대응한다.
- 반응형: 태블릿 ≤1024px, 모바일 ≤768px. `--layout-gutter`가 32 → 24 → 16으로 바뀐다. 모바일에서는 S·M 입력칸·선택칸도 48px로 커진다(XL은 그대로).
- 확인: Figma 값과 지문(checksum) 비교로 색·간격 131개, 글자 스타일 176개가 모두 같음을 확인했다. 미리보기를 1440·1000·390 폭에서 열어 오류·가로 넘침 없음.
- 지금 프로토타입(`index.html`, Tailwind)은 그대로 둔다. 새 화면부터 이 파일을 쓴다.

## 2단계 완료: 공통 부품 → CSS (2026-12-30)
| 파일 | 부품 |
|---|---|
| `src/styles/components/forms.css` | Button · Input · Select · Textarea · Checkbox · Radio · Toggle · Field Message · 도는 원 |
| `src/styles/components/display.css` | Badge · Notice · Toast · Modal · Table · Stat Card · Empty State · Accordion · Page Title · Dropdown |
| `src/styles/components/navigation.css` | Tab 4종 · Tab Row · Pagination · Breadcrumb · Stepper |
| `src/styles/components/patterns.css` | Table Card · Data Table Block · Summary Row · Form Field · Form Card · Filter Bar · 기간 묶음 버튼 · Payment Method Card · Date Picker · File Upload · File Item (2026-12-30 추가) |
| `src/scripts/date-picker.js` · `src/scripts/file-upload.js` | 날짜 선택 · 파일 올리기 동작. 쓰는 화면에만 `</body>` 앞에 넣는다 |
| `src/styles/components.html` | 모든 부품을 한눈에 보는 미리보기. 쓰는 방법(HTML)도 여기서 그대로 가져간다 |

- 불러오는 순서: `tokens.css` → `base.css` → `forms.css` → `display.css` → `navigation.css` → `patterns.css` (틀을 쓰면 그 다음 `layout.css`).
- Figma 부품 이름과 클래스의 대응표는 각 CSS 파일 맨 위에 있다.
- 확인: Figma에서 읽은 크기·색·글자·상태 값과 브라우저에서 잰 값 854개를 비교해 모두 같음(글자 폭·줄 높이의 1~3px 이내 차이는 같은 것으로 봄). 1440 · 1000 · 390 · 320 폭에서 오류·가로 넘침 없음.
- 줄 높이 바로잡음: Figma 「Auto」는 글자 크기의 약 1.2배인데 1단계 `tokens.css`에는 `normal`(Noto Sans KR에서 약 1.45배)로 나가 있었다. `1.2`로 고침(글자 클래스 54개).

### 묶음 부품 쓰는 법 (2026-12-30 추가, FIGMA_PAGES 134)
- 모바일 표 카드: 표 HTML은 하나만 만든다. `<table class="table table--cards">`의 칸에 `cell-title` · `cell-meta` · `cell-badge` · `cell-actions` · `data-label="이름"`을 붙이면 768px 이하에서 카드로 바뀐다. 태블릿은 표 그대로다(Figma에서 카드로 바뀌는 화면은 E-5 · F-2 · F-4 · F-5 · F-6 · G-7 · H-5 · S-11 · S-13). `asp:GridView`는 `TemplateField`의 `ItemStyle-CssClass`나 `RowDataBound`에서 붙인다. 회원정보(G-6)·공지(H-3)는 모바일에서도 표라서 `table--cards`를 붙이지 않는다.
- 날짜 선택: `<div class="date-field" data-date-picker="date|datetime|range" data-min="today">` 안에 입력 칸만 넣는다. 직접 쳐도 되고 달력에서 골라도 된다. `asp:TextBox`를 그대로 쓸 수 있고 「적용」을 누르면 `change` 이벤트가 난다. 서버가 받는 날짜 모양이 다르면 `data-format="yyyy-mm-dd"`처럼 바꾼다(기존 `.aspx`가 받는 모양은 미확인). 분 간격 기본값은 10분이고 `data-minute-step`으로 바꾼다(OPS-16에서 확정).
- 기간 버튼: 같은 `.filter-bar` 안에서 `data-period="7"`은 오늘까지 7일, `data-period="+30"`은 오늘부터 30일을 채운다.
- 파일 올리기: 고른 파일은 `<input type="file">`에 그대로 담겨 폼과 함께 간다(`asp:FileUpload AllowMultiple="true"`). 형식·크기·개수 검사는 안내용이므로 서버에서 다시 확인한다(OPS-14). 이 스크립트는 서버로 직접 보내지 않는다. 진행 막대가 필요한 화면은 `file-upload:change` 이벤트를 받아 따로 만든다.
- UpdatePanel로 화면 일부를 새로 그린 뒤에는 `BizDatePicker.init()` · `BizFileUpload.init()`을 다시 부른다.
- Figma와 일부러 다르게 한 곳: 파일을 끌어 왔을 때 칸 높이를 192로 유지(Figma 148, 높이가 바뀌면 깜빡임) / E-5~E-8 조회줄은 모바일에서 날짜 두 칸을 한 줄에 놓음(화면은 날짜가 두 줄로 나뉨, 부품 Filter Bar Mobile과 같게) / 태블릿 조회줄 위아래 여백 16(화면은 3~15).
- 확인: 1440 · 390 폭에서 Figma 값과 비교해 차이는 글자 폭 2px 두 곳뿐. 1440 · 1000 · 834 · 390 · 320 폭에서 가로 넘침 0. 동작 시험 55개(마우스·키보드·직접 입력·지난 시간·파일 형식·크기·개수·끌어다 놓기) 모두 통과.

### ASP.NET Web Forms에서 쓸 때
- `asp:TextBox` · `asp:DropDownList` · `asp:Button` · `asp:LinkButton`은 `CssClass`에 클래스를 그대로 넣는다.
- `asp:Button`은 `<input type="submit">`으로 나가서 아이콘과 도는 원을 넣을 수 없다. 필요한 곳은 `asp:LinkButton`이나 `<button runat="server">`를 쓴다.
- `asp:CheckBox` · `asp:RadioButton`은 `CssClass`가 바깥 `<span>`에 붙는다. `InputAttributes.Add("class", "checkbox")`로 입력 칸에 직접 넣는다.
- 모달은 `<dialog class="modal">`을 `<form runat="server">` 안에 두고 `showModal()`로 연다. 안의 서버 버튼도 그대로 동작한다. 닫기 버튼은 `type="button"`으로 둔다.

## 3단계 완료: 화면 틀 (2026-12-30)
| 파일 | 내용 |
|---|---|
| `src/styles/components/layout.css` | Header(랜딩·회원) · 상단바(태블릿·모바일) · Sidebar(로그인 전·후) · 회원 카드 · Mobile Drawer · Footer · Logo |
| `src/scripts/layout.js` | 모바일 메뉴 열기·닫기, 펼침 메뉴, 상단바 검색칸 열기, 메뉴 검색 결과. `</body>` 바로 앞에서 불러온다 |
| `src/layouts/dashboard.html` | 로그인 후 화면 틀. 그대로 복사해 본문 자리(`<main>`)만 채운다 |
| `src/layouts/public.html` | 로그인 전 화면 틀(회원 카드·검색 없음, 고객센터 있음) |
| `src/layouts/landing.html` | 랜딩 화면 틀(가로 메뉴 헤더 + 펼침 메뉴). 회원용 헤더 모양도 함께 보여 준다 |
| `src/layouts/landing-member.html` | 로그인한 채로 보는 랜딩 틀 |

- 불러오는 순서: `navigation.css` 다음에 `layout.css`.
- 폭: 1025px부터 사이드바, 1024px 이하는 상단바 + 오른쪽에서 열리는 메뉴. 푸터는 창 폭이 아니라 푸터 자신의 폭(1019px 이하이면 태블릿 모양)으로 바뀐다 — 사이드바가 있으면 푸터가 창보다 좁기 때문.
- 지금 메뉴 표시: 큰 메뉴 `.side-item`에 `is-active` + 그 `<details>`에 `open`, 하위 메뉴 링크에 `aria-current="page"`. 세 가지를 서버에서 화면마다 넣는다.
- ASP.NET: `<body>` 안 전체를 마스터 페이지로, `<main>` 안을 `ContentPlaceHolder`로. 메뉴 `<dialog>`는 `<form runat="server">` 안에 둔다(로그아웃 버튼이 서버 버튼이 될 수 있게). 이름·잔액 같은 값은 예시이고, 링크 `#`는 실제 `.aspx` 주소가 확인되면 넣는다.
- 브라우저: `:has()`와 컨테이너 쿼리를 쓴다(Chrome 105 · Edge 105 · Safari 16 · Firefox 121 이상).
- 확인: Figma에서 읽은 위치·크기 356개와 브라우저에서 잰 값을 비교해 351개가 2px 안에서 같음. 나머지 5개는 글자 상자를 재는 방식·글자 폭 차이(최대 3px, 상자 폭은 18px)로 모양은 같음. 1920~320px 11개 폭에서 가로 넘침·오류 없음. 메뉴 열기·닫기(Esc·바깥·X), 포커스 되돌리기, 끝까지 스크롤을 자동으로 시험함.

### Figma와 일부러 다르게 한 곳
| 곳 | Figma | CSS | 까닭 |
|---|---|---|---|
| 상단바 검색 버튼 | 부품 38px, 화면 44px | 44px | 실제 화면 쪽을 따름(누르기 쉬움) |
| 랜딩 「회원가입」 | 태블릿 96px·13px 글자, 모바일 104px·15px 글자 | 둘 다 104px·15 Bold | L 버튼 하나로 통일 |
| 회원 카드 버튼 4개 | 폭 104px 고정, 오른쪽이 11px 빔 | 두 칸으로 꽉 채움 | 위 잔액 상자와 오른쪽 끝을 맞춤 |
| 「대시보드」 화살표 | 있음 | 없음 | 하위 메뉴가 없음(원본 사이트와 같음) |
| 열린 메뉴의 화살표 | 아래 | 위 | 열림·닫힘을 구분(원본 사이트와 같음) |

### 펼침 메뉴와 메뉴 검색 (2026-12-30 추가, FIGMA_PAGES 133)
- 펼침 메뉴: `<nav class="gnb">` 안에 메뉴 `<button>`들과 `.mega`를 넣는다. 버튼 순서와 `.mega-cols` 안 `<ul>` 순서가 같아야 한다. 누를 때만 열리고, 같은 메뉴·바깥·Esc·Tab으로 나가기로 닫힌다.
- 로그인 여부: 서버에서 `landing.html`(전)과 `landing-member.html`(후)의 차이만 바꿔 넣는다 — 오른쪽 `.header-actions`, 빠른 실행(`<button disabled>` + 자물쇠 / `<a>`), 모바일 메뉴 아래쪽. 로그인이 필요한 하위 메뉴를 로그인 화면으로 보내는 일은 기존 사이트의 로그인 확인을 그대로 쓴다.
- 메뉴 검색: 입력칸에 `data-menu-search`를 붙이면 끝. 결과는 화면에 있는 사이드바 메뉴(`.side-menu`, `.side-links`)의 링크에서 찾으므로 주소를 두 번 적지 않는다. 비슷한 말은 링크의 `data-keywords`에 띄어쓰기로 적는다(원본 사이트의 검색어를 옮겨 둠). 모바일에서 사이드바가 안 보여도 HTML에서 지우면 안 된다.
- 확인: 펼침 메뉴 칸·버튼 위치가 Figma와 3px 안에서 같음(차이는 글자 폭). 1920~1025px에서 메뉴와 칸의 줄 맞음, 가로 넘침 0. 동작 시험 34개(마우스·키보드·한글 검색·결과 없음·자리가 모자랄 때 위로) 모두 통과, 콘솔 오류 0.

## 4단계 진행 중: 화면 (2026-12-31~)

화면과 화면 틀의 HTML은 `python3 scripts/build-pages.py`로 만든다. 메뉴·상단바·푸터가 이 파일 한 곳에만 있어서, 고친 뒤 다시 실행하면 모든 화면에 반영된다. **`src/layouts/`와 `src/pages/`의 HTML은 손으로 고치지 않는다.**

| Figma | 파일 | 화면 CSS·동작 |
|---|---|---|
| B-1 로그인, S-1 입력 비어 있음 | `src/pages/login.html` | `src/styles/pages/auth.css`, `src/scripts/auth.js` |
| S-2 비밀번호 오류 | `src/pages/login-error.html` (login.html에 서버 오류 문구만 채운 확인용) | 위와 같음 |
| B-2 · B-3 아이디 찾기 | `find-id.html` · `find-id-result.html` | 위와 같음 |
| B-4 · B-5 비밀번호 찾기 | `find-pw.html` · `find-pw-result.html` | 위와 같음 |
| B-6 회원구분, B-7 대리점 안내 창 | `signup-1-type.html` | 위 + `src/scripts/modal.js` |
| B-8 인증코드 (입력 전 · 확인됨), S-3 오류 | `signup-2-code.html` · `signup-2-code-ok.html` · `signup-2-code-error.html`(확인용) | 위와 같음 |
| B-9 약관동의 | `signup-3-terms.html` | 위와 같음 |
| B-10 회원정보 · B-11 완료 | `signup-4-form.html` · `signup-5-done.html` | 위와 같음 |
| D-2 일반 문자, S-6 · S-8 · S-21 · S-25 | `send.html` | `src/styles/pages/send.css`, `src/scripts/send.js` |
| D-3 광고 문자 (창은 D-2와 같음) | `send-ad.html` | 위와 같음 |
| E-1 주소록 관리 | `address.html` | `src/styles/pages/address.css`, `src/scripts/address.js` |
| E-2 주소록 등록 (개별 · 엑셀 · 가져오기) | `address-add.html` | 위와 같음 |
| E-4 주소록 등록대행 | `address-help.html` | 위와 같음 |
| E-5 · E-6 문자 전송 결과, S-13 내역 있음 | `result.html` | `src/styles/pages/result.css`, `src/scripts/result.js` |
| E-7 알림톡 전송결과 | `result-alim.html` | 위와 같음 |
| E-8 예약관리, S-11 내역 있음, S-12 취소 확인(제안안) | `reserve.html` | 위와 같음 |

로그인·찾기·회원가입은 `auth.css`와 `auth.js`를 함께 쓴다. `auth.css`는 `layout.css` 다음에, `auth.js`는 `layout.js` 다음에 넣는다.

### 로그인
- 빈 칸 확인: `data-auth-form` 안의 `data-required="안내 id"` 칸이 비었으면 보내지 않고 안내를 보여 준 뒤 첫 빈 칸으로 이동한다. 맞는 아이디인지는 확인하지 않는다(서버가 판단).
- 서버 오류: `data-server-error`에 글자만 넣으면 아이콘과 두 칸의 오류 모양이 자동으로 붙고, 다시 입력하면 사라진다. 비어 있으면 자리를 차지하지 않는다. 문구는 예시(OPS-10).
- 비밀번호 보기: `.field-wrap--password`로 감싸면 눈 버튼이 생긴다. 보낼 때는 자동으로 다시 숨긴다.
- 누르는 즉시 「처리 중」이 되어 두 번 보내지지 않는다. 다른 검사가 전송을 취소하거나 뒤로 가기로 돌아오면 풀린다.

### 기존 로그인 페이지에 넣을 때
- `<form>`은 기존 `<form runat="server">`를 그대로 쓴다. 입력 칸·체크박스·버튼의 `id`·`name`은 기존 이름을 유지하고 `class`와 `data-…`만 붙인다. 지금 코드의 `login-id`·`login-pw`는 자리표시이며, 입력 칸에 `name`이 없어 그대로는 값이 전송되지 않는다.
- `id`가 바뀌면 `<label for>`도 같이 바꾼다. `data-required`는 안내 문장의 `id`라서 그대로 두면 된다.
- 로그인 버튼은 `<button type="submit">` 또는 `asp:Button`을 권한다. `asp:LinkButton`이면 두 번 누름 막기와 취소 처리를 다시 확인한다.
- 확인 필요: 로그인 상태 유지 기능의 유무, 로그인 뒤 돌아갈 주소, 실패 문구(OPS-10), 돌아가기·찾기·회원가입 링크 주소.
- 시안의 「데모 로그인」은 운영에 없으므로 만들지 않았다.

### 찾기 · 회원가입
- 화면끼리 이어 둔 `.html` 주소(링크, `<form action>`, 「확인」의 `formaction`)는 미리보기용이다. 실제로 넣을 때 기존 주소로 바꾸거나 뺀다. 주소는 `scripts/build-pages.py`의 `P` 한 곳에 모여 있다.
- 칸 옆 버튼(인증요청·중복확인·인증번호 발송·확인): `data-needs="칸 id"`를 주면 그 칸이 비었을 때 진행하지 않고 안내한다. 실제 요청은 기존 기능을 연결한다. 기존 코드가 버튼의 `onclick`에 있으면 빈 칸 확인보다 먼저 실행되므로 `addEventListener`로 `auth.js` 뒤에 연결한다.
- 여러 칸이 안내 하나를 함께 쓰는 줄(이메일, 휴대전화번호)은 `data-required`에 같은 안내 id를 준다. 비밀번호 재입력은 `data-same`으로 서로 같은지만 본다.
- 형식(8자 이상 등)·중복·인증 여부는 확인하지 않는다. 기존 서버 검사를 그대로 쓴다. 필수 칸은 Figma의 「(필수)」 묶음 기준(OPS-07).
- 인증코드: 확인 전에는 「다음단계」가 `disabled`. 확인되면 서버가 `signup-2-code-ok.html` 모양으로, 틀리면 `data-server-error`에 글자를 넣어 돌려준다. **다음 단계로 갈 때 서버도 확인 여부를 다시 검사해야 한다**(화면의 잠금은 안내일 뿐이다).
- 약관: `data-agree` 세 개를 모두 골라야 「다음단계」가 열린다. `data-agree-all`은 한 번에 고르기. 동의 여부도 서버가 다시 검사한다.
- 약관 글을 바꿀 때: `bizsms-legal.jsx`를 고치고 `node scripts/build-legal.js` → `python3 scripts/build-pages.py`. 이용약관 화면(H-8)에서도 `src/partials/`를 쓴다. v3.0 같은 버전·시행일 글자는 `build-pages.py`의 `signup3()`에 있다.
- 딜러 회원: 같은 화면에서 이름과 그림만 바뀐다(`TYPES`). 미리보기는 개인·사업자 회원이다.
- 창: `<button data-modal-open="창 id">`, `<dialog class="modal" id="창 id">`, 닫는 버튼은 `data-modal-close`. 바깥·Esc로도 닫힌다.
- 확인 필요: 인증번호를 넣는 칸(찾기·회원가입 모두 Figma에 없음, OPS-04), 비밀번호 재설정 방식(OPS-05), 필수 항목과 생년월일 칸(OPS-07).

### 문자 발송
- 불러오는 순서: `layout.js` → `modal.js` → `date-picker.js` → `file-upload.js` → `send.js`.
- **탭마다 바로 열어 보기**(미리보기용): `send.html` 뒤에 `#long` 장문 · `#multi` 멀티 · `#excel` 엑셀 · `#reserve` 예약 · `#saved` 저장문자 · `#sent` 보낸문자 · `#char` 특수문자 · `#emoji` 이모티콘 · `#var` 변수 · `#empty` S-6 · `#done` S-8. `send-ad.html`도 같다.
- **서버에 붙일 때 `.send`의 `data-preview`를 지운다.** 그러면 검사를 통과한 「바로 발송」이 기존 폼 그대로 서버로 가고, S-8 창은 자동으로 열리지 않는다. 접수된 뒤 서버가 `id="send-done"` 창에 `data-modal-auto`를 붙여 돌려주면 열린 채로 나온다.
- 서버로 가는 값: `data-send-value` 네 칸 — `phones`(쉼표로 이은 번호), `type`(SMS·LMS·MMS), `when`(now·reserve), `images`(문자함에서 가져온 그림 주소). 직접 올린 이미지는 `data-image-file`, 예약 날짜·시간은 `data-reserve-date`·`data-date-time`, 제목·내용은 각 입력 칸. 이 칸들에는 아직 `name`이 없다. 기존 이름을 확인해 붙인다. 서버가 `phones`에 값을 넣어 돌려주면 받는 사람 목록이 다시 그려진다.
- 나머지 기능은 `.send`에서 이벤트로 받는다: `send:submit` `send:test` `send:check` `send:save` `send:update` `send:delete` `send:excel`. `preventDefault()`하면 화면의 기본 동작을 멈춘다. `data-preview`가 없으면 저장·수정·삭제가 목록에 자동으로 반영되지 않으므로 서버 응답으로 다시 그린다.
- 문자 종류: 90byte를 넘으면 장문, 이미지를 넣으면 멀티로 자동으로 바뀐다. 탭을 직접 누르면 고정되고 「자동으로 전환」으로 푼다. 2,000byte에서 잘리고 안내가 나온다.
- 문자함(테마·저장·보낸)은 같은 카드에 `data-box` `data-type` `data-cat`을 붙여 거른다. 저장문자는 카드를 누르면 왼쪽 편집 칸에 열린다.
- 요금은 `data-rate-sms·lms·mms`에 고객별 단가를 서버가 넣는다. 지금 값은 예시.
- **화면의 검사는 안내일 뿐이다.** 번호 형식, 수신거부 제외, 광고 표시와 080 번호, 야간 발송, 예약 시간, 이미지 형식·용량(OPS-16), 잔액은 서버가 다시 검사한다.
- 견본 문자·연락처를 바꿀 때: `node scripts/build-samples.js` → `python3 scripts/build-pages.py`. 운영에서는 서버 목록으로 바꾼다.

### 문자 발송을 만들며 바뀐 공통 부품
- `display.css`: 가운데로 모인 창 `.modal--center`와 오른쪽 위 닫기 `.modal-x`(회원가입에서 옮겨 옴). 화면 제목은 태블릿 34/42, 모바일 26/34.
- `forms.css`: 아이콘이 앞에 있는 입력 칸 `.field-wrap--icon`. `base.css`: `hidden`을 붙이면 항상 숨는다.
- `date-picker.js`: 시간을 다른 칸에 나눠 넣기 `data-date-time`, 지금부터 몇 분 뒤부터 고를지 `data-min-minutes`, 날짜 모양의 `w`(요일). `modal.js`: `data-modal-auto`를 붙인 창은 열린 채로 시작한다.

### 주소록
- 불러오는 순서: `layout.js` → `modal.js` → (등록 화면만) `file-upload.js` → `address.js`. 세 화면이 `address.css`와 `address.js`를 함께 쓴다.
- **상태마다 바로 열어 보기**(미리보기용): `address.html` 뒤에 `#add` 새 주소 추가 · `#edit` 수정 · `#picked` 연락처 선택 · `#group` 그룹 추가 · `#none` 결과 없음 · `#delete` 삭제 확인 / `address-add.html`에 `#excel` `#import` `#added` / `address-help.html`에 `#done`.
- **서버에 붙일 때 `.addr`의 `data-preview`를 지운다.** 그러면 화면은 목록을 스스로 바꾸지 않고 이벤트만 알린다. 등록대행의 「등록」은 검사를 통과하면 기존 폼 그대로 서버로 가고, 접수된 뒤 서버가 `id="help-done"` 창에 `data-modal-auto`를 붙여 돌려준다.
- 이벤트(`.addr`에서 받음): `address:send` `address:save` `address:delete` `address:move` `address:copy` `address:block` `address:dedupe` `address:group` `address:export` `address:tool` `address:upload` `address:sample` `address:import` `address:request`. 안에 들어 있는 값은 `address.js` 맨 위 설명 참고.
- 연락처 줄: 서버가 `<tr data-group="그룹" data-memo="메모">`로 채운다. 이름에 마우스를 올리면 메모, 번호에 올리면 그룹이 보인다(`title`). 고치거나 지울 수 없는 080 수신거부 번호는 `data-locked`를 붙이면 두 버튼이 잠긴다.
- 목록은 화면 폭이 아니라 **목록 칸의 폭**에 맞춰 표(520px 이상)와 카드 모양으로 바뀐다(`container-type`). 10건이 넘으면 목록 아래에 `nav.pagination`을 넣는다.
- 검색·그룹·중복번호 제거·내보내기는 지금 화면에 있는 줄만 대상으로 한다. 실제 연락처는 수천 건이므로 운영에서는 서버가 처리해야 한다.
- **화면의 검사는 안내일 뿐이다.** 번호 형식, 중복, 수신거부, 파일 형식과 크기, 동의 여부는 서버가 다시 검사한다.
- 운영 전 확인할 것은 FIGMA_PAGES 138의 「확인 필요」.

### 전송 결과
- 불러오는 순서: `layout.js` → `modal.js` → `date-picker.js` → `result.js`. 세 화면이 `result.css`와 `result.js`를 함께 쓴다.
- **상태마다 바로 열어 보기**(미리보기용): `result.html`·`result-alim.html` 뒤에 `#none` 내역 없음 · `#detail` 상세보기 · `#delete` 삭제 확인 / `reserve.html` 뒤에 `#none` · `#detail` · `#edit` 예약정보 수정 · `#cancel` 취소 확인 · `#cancelled` 취소한 뒤.
- **서버에 붙일 때 `.result`의 `data-preview="2026-12-09"`를 지운다.** 이 값은 견본 날짜의 기준일로, 견본 목록을 오늘 날짜에 맞춰 옮기는 데 쓴다. 지우면 화면은 목록을 스스로 바꾸지 않고 이벤트만 알린다.
- 이벤트(`.result`에서 받음): 문자·알림톡은 `result:` + `search` `page` `detail` `export` `delete` `save` `resend` `resend-failed` `export-failed`, 예약은 `reserve:` + `search` `page` `detail` `cancel` `update` `text` `save` `people`. 안에 들어 있는 값은 `result.js` 맨 위 설명 참고.
- 목록 줄: 서버가 `<tr data-id="번호" data-dt="2026-12-09 10:20">`로 채운다. 숫자 세 칸(`data-stat`), 건수(`data-count`·`data-list-count`), 페이지 번호(`data-pages`)도 서버가 채운다. 한 화면은 7줄.
- 상세: 서버가 채워 돌려줄 때는 두 `data-panel`의 `hidden`을 빼고, 그 줄에 `class="is-open"`을 붙인다. 값 자리는 `data-d="…"`, 받는 사람은 `data-people` 안의 줄(`data-person="번호"`)이다. 받는 사람의 상태 거르기와 번호 검색은 지금 화면에 있는 줄만 대상으로 한다.
- 예약 취소·수정은 예약 10분 전부터 막는다(화면의 시계 기준). 전송취소된 예약은 모든 입력이 잠긴다.
- 표는 화면 폭이 아니라 **목록 칸의 폭**에 맞춰 칸을 줄인다(`container-type`). 768px 이하에서는 카드 모양이 된다.
- **화면의 검사는 안내일 뿐이다.** 기간, 예약 10분 규칙, 번호 형식, 글자 수, 권한은 서버가 다시 검사한다.
- 바뀐 공통 부품: 이용안내 `.guide`를 `address.css`에서 `patterns.css`로 옮기고 두 줄 모양 `.guide--two`를 더함. 아이콘 `alert` `eye` `refresh` 추가.
- 운영 전 확인할 것은 FIGMA_PAGES 140의 「확인 필요」.
