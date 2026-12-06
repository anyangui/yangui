# 단정 앱 — 실서비스 배포 전 점검표

> 2026-12-06 작성. 서버 코드(server.js, payment.js) 원본이 저장소에 아직 없어, 서버 항목은 원본을 받은 뒤 실제 코드로 확인해야 한다.

## A. Mock 모드 끄고 실제 API로 테스트

- [ ] `server/.env.example`을 `.env`로 복사해 값 채우기. `.env`는 커밋 금지 (`.gitignore` 등록 완료)
- [ ] 변수 이름을 실제 server.js와 맞추기: `grep -n "process.env" server.js`
- [ ] server.js 맨 위 `require('dotenv').config()` 확인
- [ ] `MOCK_MODE` 판단이 `=== 'true'` 비교인지 확인 (`if (process.env.MOCK_MODE)`면 "false"도 참)
- [ ] API 키가 없으면 조용히 Mock으로 넘어가지 말고, 시작할 때 에러로 멈추게 하기
- [ ] 사진 1장 스모크 테스트 → 결과 3장, 워터마크, 확정 후 원본 다운로드까지 확인
- [ ] API 콘솔에서 사용량·요금 확인, 결제 한도 알림 설정
- [ ] Gemini 사용 시 고객 사진은 **유료 등급**으로 전송 (무료 등급은 데이터가 서비스 개선에 쓰일 수 있음). 개인정보 처리방침에 국외 위탁 기재 [확인 필요: 처리방침 문구]
- [ ] 토스페이먼츠: 테스트 키(`test_ck_`/`test_sk_`)로 결제·실패·취소 흐름 확인 → 오픈 시 `live_` 키
- [ ] `BASE_URL`이 실제 도메인인지 (결제 후 돌아오는 주소)

## B. 화면(index.html)

- [x] `<html lang="ko" data-api="on">` — 실제 도메인에서도 서버 모드로 동작 (아티팩트 반영 2026-12-04)
- [x] `/payment.js` 로드 실패 시 데모 모드로 전환 (아티팩트 미리보기 보호)
- [x] SSE `queue` 신호 → "앞에 n명이 기다리고 있어요" 표시
- [ ] AI 제공사를 Gemini로 바꾸면 "NVIDIA 클라우드 AI로 전송", "NVIDIA 가속 엔진 구동 중..." 문구 수정
- [ ] 로컬에 있는 index.html을 아티팩트 최신본과 맞추기 (옛 버전을 올리면 위 수정이 사라짐)

## C. 메모리 보호 (4GB 서버)

- [ ] `server/job-queue.js`를 server.js에 연결 (README "서버 큐 연결")
- [ ] 결과 3장을 `Promise.all`이 아니라 **순서대로** 생성
- [ ] multer 업로드 제한 15MB (화면과 동일), 받은 뒤 긴 변 1024px 정도로 줄이고 원본 버퍼 해제 [확인 필요: 모델 입력 권장 해상도]
- [ ] sharp 사용 시 `sharp.concurrency(1)`, `sharp.cache(false)`
- [ ] pm2 실행: `pm2 start server.js --node-args="--max-old-space-size=2048" --max-memory-restart 2500M`
- [ ] 동시 요청 5건 테스트 (메모리 제한 상태):
  ```bash
  node --max-old-space-size=1536 server.js
  ```
  다른 터미널에서 결제 테스트 키로 5건을 연달아 접수 → 서버가 살아 있고, 순번 표시가 1→0으로 줄어드는지 확인

## D. 정책과 실제 동작 일치

- [ ] 168시간 뒤 원본·결과물 자동 삭제가 실제로 동작
- [ ] 확정 즉시 나머지 2장과 원본 삭제
- [ ] 생성 실패·시간 초과 시 결제 자동 취소 (job-queue의 `onFail`에 토스 취소 API 연결) [확인 필요: 부분 환불/재시도 정책]
- [ ] 여권·신분증 등 관공서 제출용 불가 고지 노출 확인
