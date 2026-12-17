export const metadata = { title: "개인정보처리방침 | 산타의 영상 편지" };

export default function Privacy() {
  return (
    <main className="page-plain">
      <div className="narrow">
        <a href="/" className="muted" style={{ textDecoration: "none" }}>← 처음으로</a>
        <h1 className="serif" style={{ marginTop: 20 }}>개인정보처리방침</h1>
        <p className="muted">※ 아래는 기본 초안입니다. 실제 운영 전에 검토해 주세요.</p>
        <h2>수집 항목과 목적</h2>
        <p>메일 주소, 아이 이름·나이, 고객이 적은 이야기: 맞춤 영상 제작과 전달에만 사용합니다. 결제 정보는 토스페이먼츠가 처리하며 저희는 카드 정보를 저장하지 않습니다.</p>
        <h2>처리 위탁</h2>
        <p>영상 제작을 위해 다음 업체에 입력 정보가 전달됩니다: Anthropic(대본 작성), ElevenLabs(음성 합성), fal.ai(영상 합성), Resend(메일 발송), 토스페이먼츠(결제).</p>
        <h2>보관 기간</h2>
        <p>주문일로부터 90일 뒤 자동 삭제합니다. 법령에 따라 보관이 필요한 거래 기록은 해당 기간 동안 보관합니다.</p>
        <h2>문의</h2>
        <p>개인정보 관련 문의는 사이트 하단의 문의 메일로 보내 주세요.</p>
      </div>
    </main>
  );
}
