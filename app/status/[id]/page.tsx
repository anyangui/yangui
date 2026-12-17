import StatusView from "./StatusView";

export default async function StatusPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <main className="page-plain">
      <div className="narrow">
        <a href="/" className="muted" style={{ textDecoration: "none" }}>← 처음으로</a>
        <StatusView orderId={id} />
      </div>
    </main>
  );
}
