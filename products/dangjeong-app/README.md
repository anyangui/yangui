# 단정 웹앱 — 개발 기준 문서 (담당: dangjeong-dev)

- 앱: https://claude.ai/artifact/6aTSbTNQgYE6QWMsuSAZXa (slug `2d298860-b53c-4bfb-b2b5-e1b6d4b80b65`)
- 체험단 링크: 위 주소 끝에 `#trial` (실서버에서는 `?trial`도 동작)
- 화면·정책 기준: `company/products/ai-id-photo-app.md`, 가격: `company/pricing.md`
- 체험단 운영: `ops/dangjeong-trial/tracker.md`, 사례: `ops/dangjeong-trial/cases/`

## 노트북에서 실행하기 (체험단 서버)
준비: Node.js 18 이상 (nodejs.org LTS), Google AI Studio API 키
```
cd yangui/products/dangjeong-app
git pull
cp .env.example .env      # .env 열어서 GEMINI_API_KEY, ADMIN_KEY 채우기
node server.js
```
- 체험단 화면: `http://localhost:8000/#trial`
- 관리자 화면: `http://localhost:8000/admin?key=<ADMIN_KEY>` (접수 목록, 디자이너 요청, 전후 공개 동의, 확정본 다운로드, 파기 예정일)
- 먼저 `.env`에서 `MOCK_AI=1`로 화면 흐름을 확인 (AI 비용 0). **테스트 접수도 5명에 포함되니, 실제 체험 전에 `data` 폴더를 지우고 서버를 다시 켜세요.**
- `index.html`만 더블클릭으로 열면 서버 없이 미리보기(데모) 모드로 동작해요.
- 체험자가 노트북 서버에 접속하려면 외부 공개 주소가 필요해요 → [확인 필요: 외부 공개 방식 (예: Cloudflare Tunnel / 클라우드 배포)]

## 서버 구성 (server.js, 의존성 없음)
| 주소 | 하는 일 |
|---|---|
| `POST /api/trial` | 사진(JPEG base64)·의상·배경·메모·동의 접수. 후기 동의 필수, `TRIAL_LIMIT`(기본 5) 초과 시 거절 |
| `GET /api/jobs/:id/events` | 생성 진행 SSE (queue / stage / done / fail) |
| `GET /api/jobs/:id/preview/1~3`, `/original`, `/final` | 이미지 (`/final?download=1`은 파일 저장) |
| `POST /api/select-photo` | 1장 확정 → 나머지 2장 즉시 삭제, 원본은 전후 공개 동의자만 7일 보관 |
| `GET /admin?key=` | 체험단 관리 화면 |
- AI: Google Gemini `GEMINI_IMAGE_MODEL`(기본 `gemini-3-pro-image`, Nano Banana Pro)로 3장 동시 생성 (내추럴·클린·소프트). 한 번에 1건씩 처리, 대기 인원 표시
- 저장: `data/jobs/<id>/` (git 제외). 1시간마다 7일 지난 작업 폴더 삭제
- `payment.js`: 지금은 체험단 전용 `Payment.startTrial`만 동작. 유료 결제(토스)는 아직 없음. 새로고침해도 진행 중 작업으로 돌아옴

## 소스와 앱 동기화 규칙
- 소스 원본: 이 폴더의 `index.html` (git으로 버전 관리)
- 아티팩트 앱은 이 파일을 게시한 것. 변경 기록의 "버전"이 마지막으로 맞춘 아티팩트 버전이다.
- 수정 전: 아티팩트 최신 버전이 변경 기록의 마지막 버전과 다르면 (대표님이 다른 곳에서 고친 것) 먼저 아티팩트 내용을 `index.html`로 가져와 커밋한다.
- 수정 후: `index.html`을 고치고 → 아티팩트에도 같은 변경 게시 → 변경 기록에 새 버전 기록 → 커밋·푸시.

## 구조
- 프런트엔드 = 아티팩트 HTML 1개 (Tailwind CDN, IBM Plex Sans KR)
- `<html data-api="on">`이면 서버 모드: `/payment.js`를 불러와 토스 결제 → `/api/jobs/:id/events`(SSE)로 생성 진행 → `/api/select-photo`로 확정
- `/payment.js` 로드 실패(아티팩트 미리보기 등) 시 자동으로 데모 모드(브라우저 안에서만 미리보기)
- 서버 코드(server.js, payment.js)는 이 저장소에 없음 → 위치: [확인 필요]

## 체험단 모드 (`#trial`) — 2026-12-04 추가
- 배너 "무료 체험단 전용 링크예요", 디자이너 1:1 보정형 고정
- 동의: (필수) 후기 작성 / (선택) 전후 사진 사례 공개 → 필수 미체크 시 시작 불가
- 버튼: "무료 체험 시작 (디자이너 보정형 0원)"
- 확정 후 후기 질문 4개 + "질문 복사하기" (당근 채팅으로 회신 받음)
- **결제 안전장치**: 서버 모드에서 `window.Payment.startTrial`이 없으면 결제로 넘기지 않고 "체험 접수는 당근 채팅으로 안내드려요"만 띄움

### 서버 작업 필요 (체험자가 앱으로 직접 접수하려면)
`payment.js`가 `window.Payment.startTrial(params)`를 제공해야 한다.
```
params = { file, outfit, background, memo, consent: { review: true, beforeAfter: boolean } }
반환 = resumePaidJob과 같은 형태 { jobId, outfit, background, tier: 'designer', memo }
```
- 서버 쪽 규칙: 결제 없이 designer 작업 생성 / 체험 인원 5명 상한 / consent를 작업 기록에 저장 (beforeAfter=false면 사례 활용 금지)
- 연결 전까지는 `ops/dangjeong-trial/tracker.md`의 수동 처리 순서로 운영

## 백로그 (위에서부터)
1. 외부 공개 방식 정하기 (체험자가 노트북 서버에 접속) + 실제 Gemini 키로 품질 확인
2. 원본 저장 버튼: 아티팩트 뷰어에서는 다운로드가 막혀 동작 안 함 (실서버에서는 정상). 미리보기에서도 필요하면 downloads 기능 연결
3. 사례 페이지: 전후 공개 동의한 체험자 결과로 앱 첫 화면 샘플 교체 (사례 2건 이상 모이면)
4. 미리보기 워터마크 (서버에 이미지 라이브러리 필요, 유료 오픈 전)
5. 유료 결제(토스) 연결 — 체험단 이후

## 변경 기록
| 날짜 | 버전 | 내용 |
|---|---|---|
| 2026-12-06 | 1796575914-f68a | 서버 모드에서 AI 생성 전 가짜 보정 미리보기 제거 → 내 사진 + "고른 조합으로 AI가 만들어요" 안내, 생성 후 실제 결과로 전후 비교. 서버 연결 끊김 시 안내 문구, 큰 사진 413 응답, API 요청 로그 |
| 2026-12-06 | 1796571731-7fad | 체험단 서버(server.js, payment.js) 추가 — Gemini Nano Banana Pro로 3장 생성, 5명 상한, 관리자 화면, 7일 파기. 앱 문구: NVIDIA→Google AI, 대기 안내, 전후 공개 시 원본 7일 보관 안내. MOCK 모드로 접수→3장→확정→다운로드→새로고침 복귀→5명 상한 확인 |
| 2026-12-06 | 1796355115-d2ec | 아티팩트 소스를 `index.html`로 저장 (git 관리 시작). 로컬 실행 확인: #trial 배너·동의 체크·데모 생성 정상 |
| 2026-12-04 | 1796355115-d2ec | 관공서 제출용 불가 고지 추가, 디자이너형 "24시간·미세 수정 1회" 안내 추가, 체험단 모드(#trial: 배너·동의·0원 버튼·후기 질문·결제 차단) 추가 |
