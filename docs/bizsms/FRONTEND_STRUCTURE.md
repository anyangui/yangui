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
| `src/styles/tokens.css` | 자동 생성. CSS 변수(색 106 · 간격 18 · 모서리 5 · 레이아웃 2 · 아이콘 선 8 · 그림자 3 · 글꼴)와 글자 클래스 176개. 손으로 고치지 않음 |
| `src/styles/base.css` | 화면 공통: 글꼴·글자색·바탕·포커스 링·본문 폭(`.container`)·흰 카드(`.surface-card`)·숫자(`.num`) |
| `src/styles/preview.html` | 브라우저로 열어 색·글자·간격을 눈으로 확인하는 페이지 |

- 불러오는 순서: `tokens.css` → `base.css` → (다음 단계) 부품 CSS. ASP.NET에서는 마스터 페이지 `<head>`에 넣는다.
- 글자 클래스: 기본은 `.t-display` `.t-h1` `.t-h2` `.t-h3` `.t-body-l` `.t-body` `.t-body-medium` `.t-caption` `.t-button` (+ 랜딩 `.t-hero` `.t-lead` `.t-title` `.t-kpi` `.t-cta`, 입력 `.t-control`). Figma 「Text / 13 Medium / 행간 140%」 같은 세부 스타일은 `.t-text-13-medium-lh140p`처럼 이름이 그대로 대응한다.
- 반응형: 태블릿 ≤1024px, 모바일 ≤768px. `--layout-gutter`가 32 → 24 → 16으로 바뀐다.
- 확인: Figma 값과 지문(checksum) 비교로 색·간격 131개, 글자 스타일 176개가 모두 같음을 확인했다. 미리보기를 1440·1000·390 폭에서 열어 오류·가로 넘침 없음.
- 지금 프로토타입(`index.html`, Tailwind)은 그대로 둔다. 새 화면부터 이 파일을 쓴다.
