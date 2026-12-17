"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

export default function Confirm() {
  const params = useSearchParams();
  const router = useRouter();
  const [error, setError] = useState("");
  const sent = useRef(false);

  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    const paymentKey = params.get("paymentKey");
    const orderId = params.get("orderId");
    const amount = params.get("amount");
    if (!paymentKey || !orderId || !amount) {
      setError("결제 정보가 올바르지 않아요.");
      return;
    }
    fetch("/api/payments/confirm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paymentKey, orderId, amount }),
    })
      .then(async (r) => {
        const data = await r.json();
        if (!r.ok) throw new Error(data.error ?? "결제 승인에 실패했어요.");
        router.replace(`/status/${orderId}`);
      })
      .catch((e) => setError(e.message));
  }, [params, router]);

  if (error) {
    return (
      <>
        <h1 className="serif">결제를 완료하지 못했어요</h1>
        <p className="error">{error}</p>
        <p className="muted">돈이 빠져나갔는데 이 화면이 보이면 문의 메일로 알려 주세요. 바로 확인해 드릴게요.</p>
        <a href="/" className="btn secondary" style={{ marginTop: 16 }}>처음으로</a>
      </>
    );
  }
  return (
    <>
      <div style={{ fontSize: 56 }}>🎁</div>
      <h1 className="serif">결제를 확인하고 있어요</h1>
      <p className="muted">잠시만 기다려 주세요. 창을 닫지 마세요.</p>
    </>
  );
}
