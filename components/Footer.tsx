// 전자상거래법·PG 심사에 필요한 사업자 정보. .env의 NEXT_PUBLIC_BIZ_* 값으로 채웁니다.
export default function Footer() {
  const biz = {
    name: process.env.NEXT_PUBLIC_BIZ_NAME || "(상호)",
    ceo: process.env.NEXT_PUBLIC_BIZ_CEO || "(대표자)",
    regNo: process.env.NEXT_PUBLIC_BIZ_REG_NO || "(사업자등록번호)",
    salesNo: process.env.NEXT_PUBLIC_BIZ_SALES_NO || "(통신판매업 신고번호)",
    address: process.env.NEXT_PUBLIC_BIZ_ADDRESS || "(사업장 주소)",
    phone: process.env.NEXT_PUBLIC_BIZ_PHONE || "(연락처)",
    email: process.env.NEXT_PUBLIC_BIZ_EMAIL || "(문의 메일)",
  };
  return (
    <footer>
      <div className="container">
        <div>
          {biz.name} · 대표 {biz.ceo} · 사업자등록번호 {biz.regNo} · 통신판매업 {biz.salesNo}
        </div>
        <div>
          {biz.address} · {biz.phone} · {biz.email}
        </div>
        <div style={{ marginTop: 8 }}>
          <a href="/terms">이용약관·환불정책</a> · <a href="/privacy">개인정보처리방침</a>
        </div>
      </div>
    </footer>
  );
}
