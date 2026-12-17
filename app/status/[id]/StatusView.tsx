"use client";

import { useEffect, useState } from "react";

type Info = { status: string; childNames: string[]; email: string; videoUrl: string | null };

const STEPS = [
  { key: "paid", label: "결제 완료" },
  { key: "writing", label: "산타가 편지를 쓰는 중" },
  { key: "voicing", label: "산타가 편지를 읽는 중" },
  { key: "rendering", label: "영상으로 만드는 중 (5~15분)" },
  { key: "done", label: "완성!" },
];

export default function StatusView({ orderId }: { orderId: string }) {
  const [info, setInfo] = useState<Info | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let stopped = false;
    async function poll() {
      try {
        const r = await fetch(`/api/orders/${orderId}`, { cache: "no-store" });
        const data = await r.json();
        if (!r.ok) throw new Error(data.error);
        if (stopped) return;
        setInfo(data);
        if (data.status !== "done" && data.status !== "failed") timer = setTimeout(poll, 5000);
      } catch (e) {
        setError(e instanceof Error ? e.message : "상태를 불러오지 못했어요.");
      }
    }
    poll();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [orderId]);

  if (error) return <p className="error" style={{ marginTop: 24 }}>{error}</p>;
  if (!info) return <p className="muted" style={{ marginTop: 24 }}>불러오는 중…</p>;

  const names = info.childNames.join(", ");

  if (info.status === "pending_payment") {
    return (
      <>
        <h1 className="serif" style={{ marginTop: 20 }}>아직 결제 전이에요</h1>
        <a href={`/order/${orderId}`} className="btn">결제하러 가기</a>
      </>
    );
  }

  if (info.status === "failed") {
    return (
      <>
        <h1 className="serif" style={{ marginTop: 20 }}>영상을 만드는 중에 문제가 생겼어요</h1>
        <p className="muted">
          걱정하지 마세요. 결제는 안전하게 처리되었고, 저희가 확인해서 직접 다시 만들어 보내 드릴게요. 주문번호: {orderId}
        </p>
      </>
    );
  }

  if (info.status === "done" && info.videoUrl) {
    return (
      <>
        <h1 className="serif" style={{ marginTop: 20 }}>🎄 {names}에게 보낼 산타 영상이 완성됐어요</h1>
        <p className="muted">같은 링크를 {info.email}로도 보냈어요.</p>
        <div className="video-wrap">
          <video src={info.videoUrl} controls playsInline style={{ width: "100%" }} />
        </div>
        <a href={info.videoUrl} download className="btn block">영상 내려받기</a>
        <p className="muted" style={{ fontSize: 14, marginTop: 16 }}>
          팁: 크리스마스 아침에 TV나 태블릿으로 크게 틀어 주면 아이가 더 놀라요.
        </p>
      </>
    );
  }

  const currentIdx = STEPS.findIndex((s) => s.key === info.status);
  return (
    <>
      <h1 className="serif" style={{ marginTop: 20 }}>{names}에게 보낼 영상을 만들고 있어요</h1>
      <p className="muted">이 창을 닫아도 괜찮아요. 완성되면 {info.email}로 보내 드려요.</p>
      <ol className="progress">
        {STEPS.map((s, i) => (
          <li key={s.key} className={i < currentIdx ? "done" : i === currentIdx ? "active" : ""}>
            <span className="dot">{i < currentIdx ? "✓" : ""}</span>
            {s.label}
          </li>
        ))}
      </ol>
    </>
  );
}
