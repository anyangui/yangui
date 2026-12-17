import Checkout from "./Checkout";

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <main className="page-plain">
      <div className="narrow">
        <a href="/" className="muted" style={{ textDecoration: "none" }}>← 처음으로</a>
        <Checkout orderId={id} clientKey={process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY ?? ""} />
      </div>
    </main>
  );
}
