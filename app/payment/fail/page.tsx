export default async function FailPage({ searchParams }: { searchParams: Promise<{ message?: string; orderId?: string }> }) {
  const { message, orderId } = await searchParams;
  return (
    <main className="page-plain">
      <div className="narrow" style={{ textAlign: "center", paddingTop: 60 }}>
        <div style={{ fontSize: 56 }}>🧦</div>
        <h1 className="serif">결제가 완료되지 않았어요</h1>
        <p className="muted">{message ?? "결제가 취소되었거나 실패했어요."}</p>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 20 }}>
          {orderId && <a href={`/order/${orderId}`} className="btn">다시 결제하기</a>}
          <a href="/" className="btn secondary">처음으로</a>
        </div>
      </div>
    </main>
  );
}
