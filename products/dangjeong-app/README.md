# 단정 웹앱 — 개발 기준 문서 (담당: dangjeong-dev)

- 앱: https://claude.ai/artifact/6aTSbTNQgYE6QWMsuSAZXa (slug `2d298860-b53c-4bfb-b2b5-e1b6d4b80b65`)
- 공개 범위: **비공개(대표님만 보기) 유지** — 2026-12-06 대표님 결정. 공개 전환은 대표님 지시가 있을 때만
- 체험단 링크: 위 주소 끝에 `#trial` (실서버에서는 `?trial`도 동작)
- 화면·정책 기준: `company/products/ai-id-photo-app.md`, 가격: `company/pricing.md`
- 체험단 운영: `ops/dangjeong-trial/tracker.md`, 사례: `ops/dangjeong-trial/cases/`

## 구조
- 프런트엔드 = 아티팩트 HTML 1개 (Tailwind CDN, IBM Plex Sans KR)
- `<html data-api="on">`이면 서버 모드: `/payment.js`를 불러와 토스 결제 → `/api/jobs/:id/events`(SSE)로 생성 진행 → `/api/select-photo`로 확정
- `/payment.js` 로드 실패(아티팩트 미리보기 등) 시 자동으로 데모 모드(브라우저 안에서만 미리보기)
- 서버 코드(server.js, payment.js) 원본은 대표님 노트북에만 있음 → 저장소로 옮기기 [확인 필요]
- 이 폴더에 있는 서버 부품:
  - `server/job-queue.js` — 메모리 보호 큐 (결제된 작업 1건씩 처리, 결제 전 대기 인원 차단, 시간 초과 시 환불 호출). 테스트: `node --test products/dangjeong-app/server/job-queue.test.js`
  - `server/.env.example` — 환경 변수 예시 (.env는 커밋 금지)
  - `docs/deploy-checklist.md` — 실서비스 배포 전 점검표

## 서버 큐 연결 (server.js 원본을 받은 뒤 적용)
`emit`, `cancelPayment`, `generateVariant`는 server.js의 실제 함수 이름으로 바꾼다.
```js
const { createJobQueue } = require('./job-queue');
const queue = createJobQueue({
  emit: (jobId, event, data) => emit(jobId, event, data),          // SSE 전송
  onFail: (jobId) => cancelPayment(jobId),                          // 토스 결제 취소
});

// 1) 결제창 열기 전(체크아웃 라우트 맨 앞): 대기 인원 상한이면 결제 자체를 막는다
if (!queue.canAccept()) return res.status(503).json({ error: '지금 주문이 많아요. 1~2분 뒤 다시 시도해 주세요.', code: 'BUSY' });

// 2) 결제 승인 직후: 결제된 작업은 거절하지 않고 줄 세운다. 3장은 순서대로 생성
queue.enqueue(jobId, async (signal) => {
  const previews = [];
  for (let v = 0; v < 3; v++) previews.push(await generateVariant(job, v, { signal })); // 안쪽 fetch에 signal 전달
  emit(jobId, 'done', { previews });
});

// 3) SSE 연결(/api/jobs/:id/events) 시: 새로고침한 손님에게 현재 순번 전송
const ahead = queue.ahead(req.params.id);
if (ahead > 0) emit(req.params.id, 'queue', { ahead });
```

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
0. [서버] server.js·payment.js 원본을 저장소로 옮기고 `server/job-queue.js` 연결 → `docs/deploy-checklist.md` C항목 테스트
1. [서버] `Payment.startTrial` 구현 + 체험 5명 상한 — 서버 코드 위치 확인 후
2. 원본 저장 버튼: 아티팩트 뷰어에서는 다운로드가 막혀 동작 안 함 (실서버에서는 정상). 미리보기에서도 필요하면 downloads 기능 연결
3. 사례 페이지: 전후 공개 동의한 체험자 결과로 앱 첫 화면 샘플 교체 (사례 2건 이상 모이면)
4. 처리 시간 문구 "보통 20초 안팎" vs 단가표 납기(기본형 당일) 정리 — 실측 후

## 변경 기록
| 날짜 | 버전 | 내용 |
|---|---|---|
| 2026-12-04 | 1796355115-d2ec | 관공서 제출용 불가 고지 추가, 디자이너형 "24시간·미세 수정 1회" 안내 추가, 체험단 모드(#trial: 배너·동의·0원 버튼·후기 질문·결제 차단) 추가 |
| 2026-12-06 | — | 서버 메모리 보호 큐(`server/job-queue.js`, 테스트 5개 통과), `.env.example`, 배포 전 점검표 추가. 아티팩트는 앞서 `data-api="on"`·대기 순번 표시·payment.js 로드 실패 시 데모 전환 반영 |
