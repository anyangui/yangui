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
