export const metadata = { title: "이용약관·환불정책 | 산타의 영상 편지" };

export default function Terms() {
  return (
    <main className="page-plain">
      <div className="narrow">
        <a href="/" className="muted" style={{ textDecoration: "none" }}>← 처음으로</a>
        <h1 className="serif" style={{ marginTop: 20 }}>이용약관·환불정책</h1>
        <p className="muted">※ 아래는 기본 초안입니다. 실제 운영 전에 사업 내용에 맞게 검토해 주세요.</p>
        <h2>서비스 내용</h2>
        <p>고객이 입력한 정보를 바탕으로 AI가 산타 캐릭터의 맞춤 영상을 만들어 메일로 제공하는 디지털 콘텐츠 서비스입니다.</p>
        <h2>제공 기간</h2>
        <p>결제 후 보통 5~15분 안에 제공하며, 주문이 몰리면 최대 24시간까지 걸릴 수 있습니다.</p>
        <h2>청약철회·환불</h2>
        <p>영상 제작이 시작되기 전에는 전액 환불합니다. 맞춤 제작 디지털 콘텐츠의 특성상 제작이 완료된 뒤에는 단순 변심에 의한 환불이 제한됩니다(전자상거래법 제17조 제2항). 다만 이름 오류, 영상 재생 불가 등 서비스 하자가 있으면 무료로 다시 제작하거나 전액 환불합니다.</p>
        <h2>이용 제한</h2>
        <p>타인을 비방하거나 아이에게 부적절한 내용은 영상에서 제외될 수 있습니다.</p>
      </div>
    </main>
  );
}
