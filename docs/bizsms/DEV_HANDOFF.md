# BizSMS 개발 인계 문서 (프론트엔드 교체용)

대상: 기존 ASP.NET Web Forms 사이트(bizmunja.co.kr)의 **화면(HTML/CSS/JS)만** 새 디자인으로 교체하는 개발자.
백엔드(로그인·세션·결제·발송)는 건드리지 않는다. 기준 디자인은 Figma 파일 `BizSMS — Design System & Prototype`이다.

## 1. 무엇을 어디서 보나
Figma 파일은 2026-12 에 아래 구조로 단순화했다. 이전 작업 페이지는 `───── 보관 (수정 금지) ─────` 구분선 아래에 그대로 보관되어 있다(삭제 없음).

**수정 규칙**: 고칠 때는 구분선 위 앞쪽 페이지(`시작하기` ~ `개발 인계 — 백엔드`)만 고친다. 구분선 아래 보관 페이지는 이전 기록이라 고치지 않는다(`99_Archive`의 Code 레이어 포함). 앞쪽과 보관본이 다르면 앞쪽이 맞다. 보관 페이지를 지울 때는 버전 백업을 먼저 남기고 따로 확인을 받는다.

| 알고 싶은 것 | 어디 |
|---|---|
| 파일 안내 | Figma `시작하기` |
| 색·간격·글자·모서리·그림자, 부품(기본 모양), MMS 배너 이미지 | Figma `디자인 시스템`(① 색 ② 글자 ③ 간격·모서리·그림자·화면 폭 ④ 아이콘 ⑤ 부품, 맨 아래 MMS 배너 7장) + 이 저장소 `design-tokens.css` |
| 화면(데스크톱 1440 · 태블릿 834 · 모바일 390) | Figma `화면 (데스크톱·태블릿·모바일)` — 화면 한 줄에 세 크기가 나란히 |
| 상태 화면 S-n (원본에 없던 오류·확인·완료) | 승인된 14개(S-1·2·3·6·8·11·13·14·15·16·17·20·26·27, 2026-12-21)는 Figma `화면` 페이지의 `✅ S-n` 구역(관련 열 맨 아래), 승인 전 13개는 `제안안 화면 (승인 전)` — 한 줄에 세 크기 |
| 어디로 이동하는지 | Figma `화면 흐름`(① 사이트맵 ② 사용자 워크플로우 ③ 실제 화면 썸네일 + 화살표) + `screen-inventory.csv` |
| 직접 눌러 보는 시연 | Figma `프로토타입`(시나리오 17개 — ▶ Present에서 L1~L7 · S1~S3 · P1~P3 · R1 · W1 · BTN 선택) |
| 프론트엔드 인계 | Figma `개발 인계 — 프론트엔드`(이 문서의 요약) |
| 백엔드 인계(화면별 서버 기능) | Figma `개발 인계 — 백엔드` + `BACKEND_SPEC.md` |
| 부품의 모든 변형(원본 부품) | Figma `디자인 시스템` 페이지 ⑥ 「부품 원본」 (이동·삭제 금지 — 화면이 여기에 연결됨) |
| 이전 화면·보관본 | Figma 구분선 `───── 보관 (수정 금지) ─────` 아래 `03. Dashboard` · `03-B. 조립 화면` · `04. Responsive` · `99_Archive` (나머지 보관 페이지 7개는 내용을 앞쪽으로 옮긴 뒤 지움 — `FIGMA_PAGES.md` 73번) |
| 운영 확인이 필요한 항목 | `OPS_CHECKLIST.md` |

`화면` 페이지의 코드(A-1~H-8)와 원본 번호(#n, `screen-inventory.csv`)의 대응은 Figma `화면 흐름` ① 사이트맵과 `시작하기` 「표기 규칙 · 범례」에 있다. 제안안(`S-n`)은 원본에 없던 상태 화면이며 승인 전이라 `화면`·`화면 흐름`에는 넣지 않고 `제안안 화면 (승인 전)` 페이지에 따로 두었다.

**역할 구분:** 프론트엔드 = 이 문서(화면·부품·반응형). 백엔드 = `BACKEND_SPEC.md`(서버 기능·로그인 필요 여부·서버에서 확인할 항목). 서버 컨트롤의 `id`·`name`은 양쪽 모두 바꾸지 않는다.

## 2. 디자인 토큰
- `design-tokens.css`와 `design-tokens.json`이 Figma 변수·스타일과 1:1이다(색 106 · 간격 18 · 모서리 5 · 레이아웃 2 · 그림자 3, JSON에는 글자 스타일 176개·아이콘 색 모드 8개·화면 폭 기준도 들어 있음, 2026-12-22 대조). 값이 다르면 **Figma가 맞다**.
- 이름 규칙: Figma `color/brand/primary` → CSS `--color-brand-primary`.
- 브랜드 파랑은 `#2563EB` 하나로 통일했다(`--color-brand-primary`). 호버는 `--color-brand-hover`(#1D4ED8).
- 글자 스타일은 핵심 9개(Display·H1~H3·Body L·Body·Body Medium·Caption·Button)를 `.t-*` 클래스로 제공한다. Figma에는 화면 전용 「Text / 크기 굵기 / 행간 …」 스타일이 100여 개 더 있다(화면의 글자를 스타일에 연결한 것). 개발에서는 화면에 나온 px·굵기·행간을 그대로 따르면 된다. 글자 크기는 모두 정수(8~64px)다 — 12.5·13.5 같은 소수 크기는 13·14로 맞췄다(㊻).
- 글꼴은 Noto Sans KR. 금액·건수 같은 숫자를 같은 폭으로 맞출 때만 Inter를 보조로 쓴다(기존 사이트의 `num` 클래스). 줄 간격은 px 값이다(예: Body 14 = 22px). 기존 CSS의 Tailwind 크기(`text-[14px]` 등)는 이 스타일 값으로 바꿔 맞춘다.
- 아이콘 선 색은 Figma 변수 `BizSMS / Icon Tone`(Strong·Muted·Brand·Danger·Inverse …)로 바뀐다. 코드에서는 `currentColor`를 쓰면 된다.
- `design-tokens.json`은 2026-12-22 Figma 기준으로 새로 만들었다(W3C Design Tokens 형식, 토큰마다 Figma 이름·CSS 이름 표시). `bizsms-unify.css`는 옛 토큰이다. 새 화면은 `design-tokens.css`를 기준으로 하고, 겹치는 값은 이쪽으로 옮긴다.

## 3. 부품(컴포넌트) 목록 — Figma `디자인 시스템` ⑥ 부품 원본
이름 = Figma 컴포넌트, 속성 = 변형(Variant) 또는 글자(T)·켜고끄기(B)·아이콘 교체(I). 아래 표대로 HTML 부품을 하나씩 만들면 화면이 조립된다.

| 컴포넌트 | 변형 수 | 속성 |
|---|---|---|
| Button | 155 | Type(Primary·Navy·Outline·Danger·Secondary·Danger Outline·Soft·Link·Icon) × State(Default·Hover·Disabled·Pressed·Loading·Success·Error) × Size(XS30·S38·M40·L48·XL52); Label(T)·Show Icon(B)·Icon(I) |
| Input | 24 | State(Default·Focus·Error·Disabled·Filled·Loading) × Size(S36·M40·L48·XL52); Placeholder(T) |
| Select | 25 | State(Default·Focus·Disabled·Selected·Open·Outlined·Loading) × Size; Placeholder·Show Icon·Icon |
| Textarea | 4 | State(Default·Focus·Error·Disabled); Placeholder·Helper |
| Field Message | 3 | Tone(Helper·Error·Success); Message(T)·Show Icon(B) — 입력칸 아래 한 줄 안내·오류·확인 문구 |
| Dropdown List / Dropdown Option | 3 / 4 | List: State(Default·Empty·Loading) · Option: State(Default·Hover·Selected·Disabled); Label(T) — 선택창을 누르면 펼쳐지는 목록 |
| Date Picker / Date Cell | 3 / 7 | Picker: Mode(Date·Date Time·Range) · Cell: State(Default·Hover·Today·Selected·In Range·Disabled·Outside); Day(T) — 예약 발송·기간 조회 달력 |
| File Upload / File Item | 4 / 3 | Upload: State(Default·Dragover·Error·Disabled); Helper(T) · Item: State(Uploading·Done·Error); File Name(T) — 서류·주소록 파일 올리기 |
| Checkbox / Radio / Toggle | 4 / 4 / 4 | 선택(Off·On) × State(Default·Disabled); Label |
| Tab | 8 | Style(Pill·Segment·Underline·Chip) × State(Active·Inactive); Label · Tab Row(묶음) |
| Table Row | 21 | Type(Header·Body) × State(Default·Hover) × Cols(3~9); Cell 1~9(T) + Slot 1~9(인스턴스 교체: Badge·Button) |
| Badge | 5 | Tone(Info·Success·Warning·Danger·Neutral); Label |
| Pagination / Page Button | 1 / 3 | Page Button: State(Default·Active·Disabled); Page |
| Modal / Toast / Notice | 2 / 4 / 4 | Modal: Size(Desktop·Mobile — 모바일은 아래에서 올라오는 시트, 손잡이·버튼 세로 L 48px); Title·Body · Toast·Notice: Tone(Info·Success·Warning·Danger); Title·Body·Message |
| Header | 4 | Type(Public·Dashboard·Tablet·Mobile) |
| Sidebar / Sidebar Item / Sidebar User Card | 2 / 2 / 1 | Sidebar: Type(Public·Dashboard); Item: State(Default·Active)·Badge·Count |
| Mobile Drawer | 2 | Login(Member·Guest) — 태블릿·모바일(≤1024px) 햄버거 메뉴, 오른쪽 320px, 뒤는 Scrim. Member: 회원 카드·충전하기·로그아웃 / Guest: 로그인·회원가입 |
| Footer | 3 | Size(Desktop·Tablet·Mobile) |
| Breadcrumb | 3 | Size(S·M·Mobile — 모바일은 집 아이콘·화살표 아이콘, 폭 채움); Parent·Current·Show Parent·Show Back |
| Page Title | 8 | Size(Default·Desktop·Tablet·Mobile) × Align(Center·Left); Title·Subtitle·Show Subtitle |
| Stat Card · Empty State · Stepper(Step Item) · Payment Method Card · Accordion Item | 2·1·3·3·2 | 각 컴포넌트의 설명 카드(Spec) 참고 |
| Form Field · Form Card · Filter Bar · Summary Row · Data Table Block | 패턴 | 컴포넌트를 묶은 반복 패턴. Filter Bar는 Size(Desktop·Mobile — 모바일은 세로로 쌓고 기간 버튼 3칸·조회 버튼 폭 채움, 모두 L 48px) |
| Table Card | 3 | Rows(3·4·5); Title·Meta·Show Badge — 모바일(≤768px)에서 표 대신 쓰는 카드. 표 한 줄 = 카드 1장, 머리글 이름이 왼쪽 Label, 칸 값이 오른쪽 Value |
| Template / List·Form·Auth, App Shell | 패턴 | 화면 뼈대 |
| Icon (107종) | 107 | 사이트 아이콘 105(`Icon / 000 #0`~ `Icon / 177 #177`, 10~28px, 코드 이름은 `icon/chat` 등) + 버튼 아이콘 2(`Icon / send`·`Icon / calendar`, 16×16). 원본은 디자인 시스템 `Block 4 · 아이콘` 한곳 |

각 컴포넌트 옆에 `Spec` 카드가 있어 치수·색·쓰임·쓰면 안 되는 경우가 적혀 있다. 개발 시 그 카드를 먼저 읽는다.

## 4. 상태(State) 규칙 — 모든 부품 공통
- 마우스를 올리면(Hover) 색만 바뀌고 크기·위치는 바뀌지 않는다. 링크형 버튼은 글자 밑줄 없이 색만 바뀐다.
- 비활성(Disabled)은 회색 바탕+연한 글자, 눌러도 아무 일도 없다.
- 오류(Error)는 빨간 계열 테두리(`--color-status-danger`), 입력 중(Focus)은 파랑 테두리+포커스 링(`--focus-ring`). 정확한 모양은 Input·Textarea 컴포넌트의 해당 변형을 따른다.
- 서버 응답을 기다리는 동안 버튼은 Loading 변형을 쓴다(Button Type별 Loading·Success·Error 변형은 Figma 참고). 입력창·선택창도 Loading 상태(오른쪽에 도는 표시)가 있다 — 주소 검색·중복 확인·목록 불러오기 중.
- 입력칸 아래 안내·오류 문구는 `Field Message`(Helper·Error·Success)로 통일한다. 오류는 색만 바꾸지 말고 이유와 고칠 방법을 글로 적는다.
- 화면 단위 상태: 정상 / 데이터 없음(Empty State) / 로딩 / 오류 / 권한 없음(로그인 필요 → 로그인 화면). 목록·표는 `Data Table Block`의 Filled·Empty를 따른다.
- 로그인 필요 화면(🔒, `screen-inventory.csv`)은 비로그인 접근 시 로그인 화면으로 보낸다(리턴 URL 규칙은 미확인 — OPS_CHECKLIST).

## 5. 반응형 기준
- Desktop 1440(콘텐츠 최대 1200, 거터 32) · Tablet 834(≤1024px, 거터 24) · Mobile 390(≤768px, 거터 16).
- 태블릿·모바일: 사이드바 → 상단바(로고·검색·햄버거)+드로어, 푸터 링크는 태블릿 3열·모바일 2열, 페이지 제목 44→32→26px.
- 글자 크기: 본문·안내·배지처럼 읽는 글자는 12px 이상. 휴대폰 미리보기·제품 목업처럼 화면을 줄여 그린 그림 안의 글자, 별점·단계 번호 같은 아이콘성 글자는 예외(9~10px 그대로).
- 부품 글자도 12px 이상: 버튼 XS 라벨 12 Medium, 사이드바 회원 카드 12 Regular/Medium, 푸터 고객센터·저작권 12 Regular(행간 140%). (2026-12 11px → 12px)
- 모바일(≤768px)에서 누르는 버튼·입력창·선택창은 높이 48px(`Size=L`) 이상으로 쓴다(손가락 터치 기준 44px 이상). 단, 표 줄 안의 작은 버튼(XS 30px, 현금영수증·입금대기·입금확인증 표의 「상세」 등)은 표 부품 안에 있어 그대로 둠.
- 컴포넌트는 Figma에서 `Size`/`Type`으로 데스크톱·태블릿·모바일 모양을 나눠 둔 것만 따로 만든다(Header, Footer, Page Title, Breadcrumb, Modal, Filter Bar). 모바일 전용 부품: Table Card(표 대신), Mobile Drawer(사이드바 대신). 나머지(Button·Input·Select·Tab·Toast·Pagination 등)는 같은 부품을 폭만 줄여 쓴다.
- 모바일 표: 6칸 이상 표(E-5~E-8, F-2·F-4~F-6, G-7, H-5 등)는 390 화면에서 칸이 잘린다. 모바일에서는 `Table Card` 목록으로 바꾼다(첫 칸이나 제목 칸 → Title, 날짜 → Meta, 상태 → Badge, 나머지 칸 → Label/Value 줄). 3칸 이하 표(G-6 회원 등급, H-3 공지)는 표 그대로 둔다.

## 6. 화면 → 부품 대응 (읽는 법)
Figma 화면 안의 부품은 대부분 **인스턴스**(컴포넌트 복사본)이다. 인스턴스를 클릭하면 어떤 컴포넌트인지 보인다. 대략적인 교체 현황(남은 것 포함)은 `FIGMA_PAGES.md` ㉘~㊸에 있다. 아직 인스턴스가 아닌 것(개발 시 직접 구현):
- 업종 선택 카드(아이콘+글자), 진한 남색(#1E2B5C) 통신사 버튼, 회색·어두운 색 일부 버튼, 눈 아이콘 비밀번호 입력창, 기호·이모지가 든 입력창
- 높이 30·34·40의 작은 탭, 남색 제목, 공개 페이지 제목 블록
- 표 본문 줄은 모두 `Table Row`로 교체됨(㊾·㊿·52번). 쪽 번호 줄만 `Pagination` 부품 그대로

## 7. 내보내기(Export)
- 이미지: 아이콘 107종(`Icon / …`, 디자인 시스템 `Block 4 · 아이콘`)과 로고는 Figma에 SVG 내보내기 설정이 되어 있다(Dev Mode에서 선택 → Export). 선 색은 코드에서 `currentColor`로 바꿔 쓴다. MMS 업종 사진·히어로 이미지는 이 저장소 `assets/`에 있다.
- 토큰: `design-tokens.css`(이 저장소). Figma에서 바뀌면 같은 이름으로 갱신한다.
- 치수 확인: Figma Dev Mode에서 인스턴스를 선택하면 변형 속성과 치수·색 변수 이름이 보인다.
- 주석: 화면 프레임 67개(원본 40 + 제안안 27)와 부품 7종(Button·Tab·Table Row·Breadcrumb·Page Title·Header·Footer)에 Dev Mode 주석(Development 분류)이 달려 있다. 화면 번호·로그인 필요 여부·기존 `.aspx`(미확인은 TBD)·백엔드 기능·원본 파일이 들어 있고, 원본은 `screen-inventory.csv`다. 제안안은 `[제안안 — 승인 전]`으로 표시했다.
- 개발 준비 완료 표시: Figma 「Ready for dev」(Dev Mode, 유료 기능) 대신 `화면` 페이지 구역 이름 앞에 ✅를 붙여 표시한다(2026-12-21, A-1~H-8 화면 구역 52개 전부). 구역 이름에 ✅가 있는 화면만 개발에 들어간다. 「0 · 반응형 가이드」는 화면이 아니라 규칙이라 표시하지 않음. `제안안` 페이지 화면은 승인 후 `화면` 페이지로 옮길 때 ✅를 붙인다. 화면을 고치면 ✅를 떼었다가 다시 확인 후 붙인다.

## 8. ASP.NET Web Forms 적용 메모 (확인된 것 / 확인 필요)
확인된 방침(`WORKFLOW.md`): 백엔드는 그대로, 화면 단위로 병행 교체(Strangler).

적용할 때 지킬 것(일반 원칙 — 실제 소스 확인 전까지 가정):
1. **서버 컨트롤의 `id`/`name`을 바꾸지 않는다.** 폼 제출·ViewState·EventValidation은 컨트롤 이름에 묶여 있다. 새 HTML은 기존 `.aspx`의 입력 이름을 그대로 쓰거나, 서버 컨트롤(`asp:TextBox` 등)에 CSS 클래스(`CssClass`)만 붙이는 방식으로 입히는 것이 안전하다.
2. 공통 틀(헤더·푸터·사이드바)은 Master Page / User Control로 한 번만 교체한다.
3. `__VIEWSTATE`, `__EVENTVALIDATION`, 세션 쿠키 규칙은 화면 쪽에서 바꾸지 않는다.
4. 새 CSS는 `design-tokens.css`를 먼저 불러온 뒤 화면 CSS를 불러온다. 기존 CSS와 클래스 이름이 겹치면 접두어(`bz-`)를 붙인다.
5. 한 번에 바꾸지 말고 화면 하나씩 교체하고, 기존 페이지로 되돌릴 수 있게 둔다.

확인이 필요한 것(사용자·운영 입력): ASP.NET 소스 또는 요청/응답 캡처, 로그인 제출·리턴 URL 규칙, ViewState·CSRF 방식, 발송·결과·파일·결제의 요청/응답 형식, 각 화면의 `.aspx` 경로. → `OPS_CHECKLIST.md`, `screen-inventory.csv`의 `legacy_aspx_url`·`backend_function`(TBD) 채우기. **확인되지 않은 경로·필드는 코드에 넣지 않는다.**

## 9. 인계 전 남은 일 (디자인 쪽)
- 글자 스타일은 앞 페이지 전체(화면·제안안·프로토타입·디자인 시스템·시작하기·FE/BE 인계)에서 모두 연결됨(2026-12-22, 남은 0구간, 「화면 흐름」 축소 썸네일 제외, FIGMA_PAGES.md 99번). 자간이 있는 랜딩 제목 등은 `BizSMS / Text / 크기 굵기 / 행간 / 자간` 이름으로 스타일을 새로 만듦(글자 스타일 176개). 이름 없던 색 27개(`color/extra/…`)는 2026-12-22 쓰임별 이름으로 바꿈(`color/brand/pressed`·`color/icon/blue`·`color/landing/…`·`color/accent/…` 등, 표는 `design-tokens.css`, FIGMA_PAGES.md 97번). 직접 입력 색은 모두 변수에 연결됨(㊽).
- 위 6절의 아직 인스턴스가 아닌 것(별도 종류 추가 후 교체).
- 2026-12-22 부품 추가: Field Message, Dropdown List·Option, Date Picker·Date Cell, File Upload·File Item, Input·Select Loading(FIGMA_PAGES.md 95번). 화면 연결(96번): S-21 예약 발송(날짜 Select+Icon/calendar, 시간 Select+Icon/clock, 안내 Field Message, 열린 Date Picker 예시)·S-24 서류 첨부(완료·오류 줄 File Item, 미첨부 줄 File Upload) — 제안안 페이지 3크기. 기간 조회 화면(E-5~E-8)의 닫힌 날짜 칸은 그대로이며, 누르면 Date Picker(Range)가 열리는 것으로 개발한다. 아직 없는 것: 부품의 모바일 변형(폭만 줄여 씀).
- 2026-12-22 모바일 변형 추가(FIGMA_PAGES.md 100번) 후 화면 연결(101번): 모바일 화면의 넓은 표 13곳 → `Table Card` 목록(빈 표 4곳은 머리글 줄만 지움), #41 드로어 → `Mobile Drawer`, 빵부스러기 59곳 → `Breadcrumb Size=Mobile`, 40px 버튼·입력창·선택창 76곳 → 48px(L), Modal 인스턴스 2곳(S-12·S-19) → 아래 시트. E-1 주소록 관리 모바일은 표 대신 선택 목록(체크박스 · 이름+그룹 태그 / 전화번호 / 등록일 · 수정·삭제 아이콘, 머리글은 「전체 선택」)으로 바꿈(102번). 직접 그린 팝업 5개(B-7 대리점 안내 · S-7 발송 확인 · S-8 접수 완료 · S-10 가상계좌 발급 · S-25 특수문자)도 모바일에서는 아래 시트(폭 390, 위 모서리만 20 둥글게, 손잡이 막대, 화면 아래 844에 붙임, 버튼은 세로로 쌓고 주 버튼 위)로 바꿈(103번). 모바일 팝업은 이제 모두 아래 시트. 태블릿 점검(105번): 태블릿도 손가락 터치라 누르는 곳 최소 44px(작은 Button XS·S → L), 검색줄 선택 상자는 글자 길이만큼 폭(줄바꿈 금지), 주소록 태블릿도 선택 목록. 모바일 최종 점검(104번): 누르는 곳은 최소 44px(닫기 ×·검색 44×44, 선택 추가 44, 그룹 추가·인증번호 48), 읽는 글자는 최소 12px(9~11px은 휴대폰 미리보기 상태줄·별 리본·N 표시·체크 동그라미 같은 장식만).
- 2026-12-22 잘림·정렬 점검(FIGMA_PAGES.md 108번): 태블릿에서 본문+오른쪽 안내 2단은 안내를 표 아래로 내리고, 표는 폭을 채우며 칸 폭은 내용 비율로(잘리지 않게). 화면 제목과 설명 글은 모든 화면·모든 크기에서 가운데 정렬(`Page Title` Align=Center, 109번). 빵부스러기는 왼쪽 그대로. 로그인·찾기 카드 버튼은 모든 크기에서 카드 폭 가득. 머리띠 회원가입 버튼은 모든 크기에서 알약형(`border-radius: 9999px`). 디자인 시스템의 부품 아래 「가로 × 세로」는 기본 크기다.
- 2026-12-23 알림 위치(FIGMA_PAGES.md 113번): 입력 오류는 그 입력창 바로 아래(빨간 테두리 + `Field Message` Tone=Error), 저장 결과(성공·실패)는 저장 버튼 바로 왼쪽에 `Field Message` Tone=Success/Error로 보여 준다. 화면 위쪽에 잠깐 뜨는 Toast는 쓰지 않는다(제목을 가리고 어디서 난 일인지 헷갈림). 비밀번호 입력창은 데스크톱·태블릿 320px 고정 폭.
- 2026-12-23 H-8 이용약관(FIGMA_PAGES.md 114번): Figma에 약관 전문(제1~32조·부칙)이 스크롤 상자로 들어 있다. 문장은 `bizsms-legal.jsx`의 `TERMS`가 원본이다. 실제 사이트는 상자 높이를 고정하지 않고 페이지 전체를 늘려도 되며, 왼쪽 목차·장/조 목록을 누르면 해당 위치로 이동(앵커)한다.
- 2026-12-24 로그인·회원가입 상태 문장(FIGMA_PAGES.md 115번): 입력 아래 오류·확인 문장은 모두 `Field Message`(Error 빨강 / Success 초록, 아이콘 포함). 초록 「✓ 확인됨」 버튼은 인증이 **성공한 뒤에만** 쓰고, 오류·미확인 상태에서는 Outline 「확인」 버튼이다.
- 2026-12-24 정책 전문 화면 H-8b·H-8c·H-8d 추가(FIGMA_PAGES.md 116번). 정책 탭마다 같은 화면 틀을 쓰고 본문만 바뀐다. 광고 문자(D-3)는 일반 문자(D-2)와 같은 화면 틀에 광고 전용 항목(의무사항 안내 줄, 「광고 표시」 스위치, LMS)만 더한다.
- 2026-12-28 주소록 등록 방식 3가지 화면(FIGMA_PAGES.md 117번). 프론트: 카드 선택에 따라 아래 영역만 바꾼다(페이지 이동 아님). 엑셀은 파일을 고른 뒤 「업로드」를 눌러야 서버로 보낸다. 백엔드: 엑셀 업로드(최대 10MB·50,000건, 중복 번호 자동 제외, 잘못된 번호 안내), 샘플 양식 파일 제공, Google·Outlook 연락처 연동(OAuth)이 필요하다.
- 2026-12-28 주소록 분석(#29)은 제안안(승인 전)으로 옮겼다(FIGMA_PAGES.md 118번). 승인 전까지 프론트·백엔드 모두 개발 대상이 아니다.
- 2026-12-28 광고 문자 발송 흐름(FIGMA_PAGES.md 119번): 일반 문자와 같은 확인 창 → 접수 완료 순서. 광고 문자는 LMS 단가(시안 36원)로 비용을 계산하고, 확인 창에 「광고 · 080 수신거부 자동 포함」을 표시한다. 실제 단가는 회원 등급별 서버 값을 쓴다.
- 2026-12-29 프로토타입 화면을 「화면」 페이지 최신본으로 교체(FIGMA_PAGES.md 121번). 클릭 흐름 확인은 프로토타입 시작점 18개로 한다. 예약 취소(R1)·서비스 탈퇴(W1)는 확인 창까지 끝까지 눌러 볼 수 있다.
- 2026-12-29: 디자인 시스템 아이콘 105개 이름을 코드 이름(`Icon / 코드 이름 / 크기 · 색`)으로 정리, 예전 파랑 #3366FF 아이콘 선 44곳을 브랜드 색으로 연결 (FIGMA_PAGES 125).
- 2026-12-29: 디자인 시스템 부품 14개 설명(용도·설정·사용처·개발 방법) 채움 — 설명 없는 부품 0개 (FIGMA_PAGES 126).
- 2026-12-29: 프론트엔드 1단계 — `src/styles/tokens.css`(design-tokens.json에서 자동 생성, Figma와 값 일치 확인)·`base.css`·`preview.html`, 변환 스크립트 `scripts/build-tokens.py` 추가 (FRONTEND_STRUCTURE.md, FIGMA_PAGES 127).
- 2026-12-30: 프론트엔드 2단계 — 공통 부품 24종 CSS(`src/styles/components/`)와 미리보기 `src/styles/components.html` 추가, Figma 값 854개 대조 일치. `tokens.css`의 자동 줄 높이를 1.2로 바로잡음 (FRONTEND_STRUCTURE.md, FIGMA_PAGES 128).
- 2026-12-30: Figma 정밀 점검 — 고칠 곳 목록만 정리, 130에서 고침 (FIGMA_PAGES 129).
- 2026-12-30: Figma 점검 문제 고침 — 보이는 문제 8가지와 푸터 덮임 7화면, 색·글자 연결 0 남음, 글자 스타일 6개 추가(CSS 클래스 182개) (FIGMA_PAGES 130).
- 2026-12-30: 모바일 입력칸 높이 48px로 통일 — Figma 69칸, `forms.css` 모바일(≤768px) 규칙 추가 (FIGMA_PAGES 131).
- 2026-12-30: 프론트엔드 3단계 — 화면 틀 CSS(`src/styles/components/layout.css`)·동작(`src/scripts/layout.js`)·복사해 쓰는 틀 3개(`src/layouts/`) (FRONTEND_STRUCTURE.md 3단계, FIGMA_PAGES 132).
- 2026-12-30: 랜딩 펼침 메뉴와 메뉴 검색 결과를 Figma(A-4, D-4)와 코드(`layout.css`·`layout.js`·`src/layouts/`)에 추가 (FIGMA_PAGES 133).
- 2026-12-30: 남은 부품(모바일 표 카드·날짜 선택·파일 올리기·폼·조회줄·결제수단) CSS와 동작을 추가하고, Figma FE 인계 안내를 실제 상태에 맞춤 (FIGMA_PAGES 134).
- 2026-12-31: 로그인 화면(B-1·S-1·S-2)을 `src/pages/`에 추가. 화면 HTML은 `scripts/build-pages.py`로 만든다 (FIGMA_PAGES 135, FRONTEND_STRUCTURE 「4단계」).
- 2026-12-31: 아이디·비밀번호 찾기(B-2~B-5)와 회원가입(B-6~B-11·S-3)을 `src/pages/`에 추가. 인증번호 입력 칸이 Figma에 없어 확인 필요 (FIGMA_PAGES 136, FRONTEND_STRUCTURE 「4단계」).
- 2027-01-01: 문자 발송(D-2·D-3·S-6·S-8·S-21·S-25)과 탭별 화면(장문·멀티·저장문자·보낸문자·엑셀·예약)을 `src/pages/`에 추가. 저장·보낸문자 탭은 Figma에 없어 원본 기준 (FIGMA_PAGES 137, FRONTEND_STRUCTURE 「문자 발송」).
- 2027-01-02: 주소록(E-1·E-2·E-4)을 `src/pages/`에 추가 (FIGMA_PAGES 138, FRONTEND_STRUCTURE 「주소록」). Figma에 저장문자·보낸문자 탭과 주소록 상태 화면 12장·조각 15개 추가, E-4 배너의 안 보이던 글자 복구 (FIGMA_PAGES 139).
- 2027-01-02: 전송 결과(E-5·E-6·E-7·E-8·S-11·S-12·S-13)와 상세보기·예약 수정·취소 상태를 `src/pages/`에 추가. 상세와 예약 수정은 Figma에 없어 원본 기준 (FIGMA_PAGES 140, FRONTEND_STRUCTURE 「전송 결과」).
- 부품이 아니라 화면에만 원본 모양으로 있는 요소: 주소록 그룹 트리·체크박스 열(E-1), 문자 발송 휴대폰 미리보기·주소록 목록·템플릿 카드(D-2), 약관 전문 스크롤 상자(B-9). 화면대로 구현하고, 여러 화면에서 쓰이면 부품으로 묶는다(옛 `03-B` 조립 시범에서 나온 목록).
- 남은 제안안 13개는 운영·백엔드 확인 후 승인(2026-12-21 결정). 어떤 확인이 끝나면 어떤 화면을 승인하는지는 `OPS_CHECKLIST.md` 「남은 제안안 13개의 승인 조건」 표(OPS-04·11·13·14·15·16·17). Scrim 투명도(50% 가정) 원본 확인.
