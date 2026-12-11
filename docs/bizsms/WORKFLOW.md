# BizSMS 개편 작업 방식 (프론트엔드만 교체, 백엔드 최소 변경)

## 원칙
1. 백엔드(ASP.NET Web Forms)는 건드리지 않는다. 로그인/세션/결제/발송은 기존 `.aspx`가 처리한다.
2. 새 화면은 기존 페이지와 **병행**으로 만들고, 화면 단위로 교체한다 (Strangler 방식).
3. 개발자에게는 HTML 한 파일이 아니라 아래 4가지를 함께 전달한다.

## 전달 패키지
| 항목 | 위치 | 상태 |
|---|---|---|
| Figma 원본(네이티브 레이어, 컴포넌트, Auto layout) | Figma `BizSMS — Design System & Prototype` (페이지 00~04 구축 완료, 05 Prototype 작업 중) | 데스크톱 #2–#45 + 태블릿/모바일 일부 구축 |
| 프론트 소스 | 이 저장소 (현재: 프로토타입 정적 포팅) | 컴포넌트 분리 필요 |
| 화면 인벤토리 | `docs/bizsms/screen-inventory.csv` | 프레임 #2–#45 정리됨, Figma 프레임 연결됨. `backend_function`은 시안 기준으로 채움(확인 필요), `legacy_aspx_url`은 TBD |
| 화면 명세 | `docs/bizsms/SCREEN_SPEC.md` | 핵심 3개 흐름 작성(시안 기준) |
| 백엔드 연동 명세 | (미작성) | **ASP.NET 소스 또는 요청/응답 캡처 필요** |

## 단계
1. **인벤토리 확정** – CSV의 `legacy_aspx_url`, `backend_function` 채우기 (운영 사이트 DevTools 네트워크 탭에서 확인).
2. **Figma 정리** – Foundations(색/타이포/간격) → Components → 화면별 프레임(Desktop/Mobile). 기존 `99_Archive`의 Code 레이어는 보존.
3. **프론트 분리** – 25MB 번들/단일 HTML이 아닌 `pages/ components/ services/` 구조로 전환.
4. **Mock으로 완성** – 정상/빈 데이터/로딩/오류/권한없음 상태까지.
5. **기존 백엔드 연결** – `.aspx` 폼 POST(ViewState/EventValidation), 세션 쿠키, 리턴 URL 규칙 확인 후 adapter로 연결.
6. **기능 검수** – 로그인/세션만료, 발송, 대량 업로드, 예약, 발신번호 인증, 충전/결제, 개인정보.

## 지금 막혀 있는 것 (사용자 입력 필요)
- ASP.NET 소스 또는 접근 가능한 로그인 계정/네트워크 캡처
- 로그인 제출/리턴 URL 규칙, 세션 쿠키, ViewState·CSRF 방식
- 발송·결과·파일·결제의 요청/응답 형식

## 반응형 기준 (Figma 04. Responsive)
- Tablet 834 (≤1024px): 사이드바 → 상단바 + 햄버거 드로어, 푸터 링크 3열.
- Mobile 390 (≤768px): 거터 16px, 푸터 링크 2열, 결제수단 2열.
- 구축 완료: 대시보드 홈(#41), 드로어, 로그인(#5), 일반문자(#16), 랜딩(#2), 요금충전(#24), 전송결과(#25). 나머지 화면은 같은 규칙을 적용한다.
