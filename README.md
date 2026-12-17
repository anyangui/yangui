# 🎅 산타의 영상 편지

부모가 아이 이름, 올해 잘한 일, 소원을 적으면 산타가 아이 이름을 부르며 칭찬하는 영상을 자동으로 만들어 메일로 보내는 사이트입니다.

## 흐름

```
주문서 작성 → (무료 미리듣기) → 토스 결제 → 결제 승인
  → Claude가 한국어 대본 작성 → ElevenLabs가 산타 목소리로 읽기
  → fal.ai가 산타 이미지 + 목소리로 말하는 영상 제작
  → 완성되면 Resend로 메일 발송 (상태 화면에서도 바로 보기)
```

## 준비물 (가입·키 발급)

| 서비스 | 용도 | 발급 위치 |
|---|---|---|
| 토스페이먼츠 | 결제 | 개발자센터 → API 키 → **결제위젯 연동 키** (테스트 키로 먼저 확인) |
| Anthropic | 산타 대본 작성 | platform.claude.com → API Keys |
| ElevenLabs | 산타 목소리 | 프로필 → API Keys. Voice Library에서 굵고 따뜻한 할아버지 목소리를 골라 Voice ID 복사 |
| fal.ai | 말하는 영상 | Dashboard → Keys |
| Resend | 메일 발송 | API Keys + 보내는 도메인 인증 |
| Upstash | 주문 저장 | Redis DB 생성 → REST URL / Token (Vercel 사용 시 Marketplace에서 바로 연결) |

**산타 이미지**: 정면, 상반신, 입이 잘 보이는 오리지널 산타 캐릭터 이미지를 하나 만들어 공개 주소에 올리고 `SANTA_IMAGE_URL`에 넣으세요. 이 이미지가 모든 영상의 산타 얼굴이 됩니다.

## 로컬에서 실행

```bash
npm install
cp .env.example .env.local   # 값 채우기
npm run dev
```

AI 키 없이 화면만 확인하려면 `.env.local`에 `DEV_FAKE_PIPELINE=1`을 넣으세요. 결제 후 샘플 영상으로 전체 과정을 흉내 냅니다.

## 배포 (Vercel 추천)

1. 이 저장소를 Vercel에 연결
2. Settings → Environment Variables에 `.env.example`의 값 입력 (`NEXT_PUBLIC_SITE_URL`은 실제 도메인)
3. Upstash Redis 연결 (안 하면 주문이 사라집니다)
4. 토스 테스트 키로 결제 → 영상 수신까지 확인 후 라이브 키로 교체

## 출시 전 체크리스트

- [ ] 토스페이먼츠 가맹 심사 (사이트 하단 사업자 정보, 환불정책 필수 → `NEXT_PUBLIC_BIZ_*` 채우기)
- [ ] 통신판매업 신고번호
- [ ] 이용약관·개인정보처리방침 초안(`/terms`, `/privacy`) 검토
- [ ] fal 모델(`FAL_AVATAR_MODEL`)의 입력 형식과 1초당 가격 확인. 기본값은 `image_url` + `audio_url`을 받는 Kling AI Avatar
- [ ] 직접 3~5건 주문해서 목소리·입 모양·대본 품질 확인

## 원가 감각 (1건, 대략)

대본(Claude) 수십 원 + 목소리(ElevenLabs) 수십~백 원대 + 영상(fal, 40~50초) 수천 원 + 토스 수수료 약 3%.
영상 모델 가격이 원가의 대부분이므로 fal에서 모델별 초당 가격을 비교해 `PRICE_BASE`를 정하세요.

## 주요 파일

- `app/page.tsx`: 첫 화면 + 주문서
- `app/order/[id]/Checkout.tsx`: 토스 결제위젯
- `app/api/payments/confirm/route.ts`: 결제 승인 (금액 검증) → 제작 시작
- `lib/script.ts`: 산타 대본 프롬프트 (말투를 바꾸려면 여기)
- `lib/pipeline.ts`: 제작 단계 관리
- `app/status/[id]/StatusView.tsx`: 진행 상황·완성 영상 화면
