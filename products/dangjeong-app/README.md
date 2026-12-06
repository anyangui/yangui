# 단정 웹앱 — 개발 기준 문서 (담당: dangjeong-dev)

- 앱: https://claude.ai/artifact/6aTSbTNQgYE6QWMsuSAZXa (slug `2d298860-b53c-4bfb-b2b5-e1b6d4b80b65`)
- 체험단 링크: 위 주소 끝에 `#trial` (실서버에서는 `?trial`도 동작)
- 화면·정책 기준: `company/products/ai-id-photo-app.md`, 가격: `company/pricing.md`
- 체험단 운영: `ops/dangjeong-trial/tracker.md`, 사례: `ops/dangjeong-trial/cases/`

## 노트북에서 실행하기
```
git clone https://github.com/anyangui/yangui.git
cd yangui
git checkout claude/zealous-ritchie-cpgi4z
cd products/dangjeong-app
python3 -m http.server 8000
```
브라우저에서 `http://localhost:8000` (체험단 화면은 `http://localhost:8000/#trial`).
- 서버 파일(payment.js)이 없으면 자동으로 미리보기(데모) 모드로 돌아가요.
- 파이썬이 없으면 `npx serve .` 로도 실행돼요.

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
1. [서버] `Payment.startTrial` 구현 + 체험 5명 상한 — 서버 코드 위치 확인 후
2. 원본 저장 버튼: 아티팩트 뷰어에서는 다운로드가 막혀 동작 안 함 (실서버에서는 정상). 미리보기에서도 필요하면 downloads 기능 연결
3. 사례 페이지: 전후 공개 동의한 체험자 결과로 앱 첫 화면 샘플 교체 (사례 2건 이상 모이면)
4. 처리 시간 문구 "보통 20초 안팎" vs 단가표 납기(기본형 당일) 정리 — 실측 후

## 변경 기록
| 날짜 | 버전 | 내용 |
|---|---|---|
| 2026-12-06 | 1796355115-d2ec | 아티팩트 소스를 `index.html`로 저장 (git 관리 시작). 로컬 실행 확인: #trial 배너·동의 체크·데모 생성 정상 |
| 2026-12-04 | 1796355115-d2ec | 관공서 제출용 불가 고지 추가, 디자이너형 "24시간·미세 수정 1회" 안내 추가, 체험단 모드(#trial: 배너·동의·0원 버튼·후기 질문·결제 차단) 추가 |
