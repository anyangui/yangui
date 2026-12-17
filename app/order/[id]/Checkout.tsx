"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

type OrderInfo = { id: string; amount: number; orderName: string; email: string; childNames: string[]; status: string };

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window {
    TossPayments?: any;
  }
}

export default function Checkout({ orderId, clientKey }: { orderId: string; clientKey: string }) {
  const [order, setOrder] = useState<OrderInfo | null>(null);
  const [error, setError] = useState("");
  const [sdkReady, setSdkReady] = useState(false);
  const [widgetReady, setWidgetReady] = useState(false);
  const widgetsRef = useRef<any>(null);

  useEffect(() => {
    fetch(`/api/orders/${orderId}`)
      .then(async (r) => {
        const data = await r.json();
        if (!r.ok) throw new Error(data.error);
        if (data.status !== "pending_payment") {
          window.location.replace(`/status/${orderId}`);
          return;
        }
        setOrder(data);
      })
      .catch((e) => setError(e.message || "주문을 불러오지 못했어요."));
  }, [orderId]);

  useEffect(() => {
    if (!sdkReady || !order || widgetsRef.current) return;
    if (!clientKey) {
      setError("결제 키(NEXT_PUBLIC_TOSS_CLIENT_KEY)가 설정되지 않았어요.");
      return;
    }
    (async () => {
      try {
        const tossPayments = window.TossPayments(clientKey);
        const widgets = tossPayments.widgets({ customerKey: window.TossPayments.ANONYMOUS });
        await widgets.setAmount({ currency: "KRW", value: order.amount });
        await Promise.all([
          widgets.renderPaymentMethods({ selector: "#payment-method", variantKey: "DEFAULT" }),
          widgets.renderAgreement({ selector: "#agreement", variantKey: "AGREEMENT" }),
        ]);
        widgetsRef.current = widgets;
        setWidgetReady(true);
      } catch (e) {
        console.error(e);
        setError("결제창을 불러오지 못했어요. 새로고침해 주세요.");
      }
    })();
  }, [sdkReady, order, clientKey]);

  async function pay() {
    if (!widgetsRef.current || !order) return;
    try {
      await widgetsRef.current.requestPayment({
        orderId: order.id,
        orderName: order.orderName,
        customerEmail: order.email,
        successUrl: `${window.location.origin}/payment/success`,
        failUrl: `${window.location.origin}/payment/fail`,
      });
    } catch (e: any) {
      // 사용자가 결제창을 닫은 경우 등
      if (e?.code !== "USER_CANCEL") setError(e?.message ?? "결제를 진행하지 못했어요.");
    }
  }

  return (
    <>
      <Script src="https://js.tosspayments.com/v2/standard" onReady={() => setSdkReady(true)} />
      <h1 className="serif" style={{ marginTop: 20 }}>결제하기</h1>
      {order && (
        <p className="muted">
          {order.childNames.join(", ")}에게 보내는 산타 영상 · <strong style={{ color: "var(--ink)" }}>{order.amount.toLocaleString("ko-KR")}원</strong>
          <br />
          완성 영상은 {order.email}로 보내 드려요.
        </p>
      )}
      <div className="card" style={{ padding: 12, marginTop: 20 }}>
        <div id="payment-method" />
        <div id="agreement" />
      </div>
      <div style={{ marginTop: 20 }}>
        <button className="btn block" onClick={pay} disabled={!widgetReady}>
          {widgetReady && order ? `${order.amount.toLocaleString("ko-KR")}원 결제하기` : "결제창 불러오는 중…"}
        </button>
        {error && <p className="error">{error}</p>}
      </div>
    </>
  );
}
