import { NextResponse, after } from "next/server";
import { z } from "zod";
import { loadOrder, saveOrder, runPipeline } from "@/lib/pipeline";

export const maxDuration = 120; // 결제 확인 후 대본·목소리·영상 요청까지 백그라운드로 처리

const bodySchema = z.object({
  paymentKey: z.string().min(1).max(200),
  orderId: z.string().uuid(),
  amount: z.coerce.number().int().positive(),
});

export async function POST(req: Request) {
  const parsed = bodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "잘못된 요청입니다" }, { status: 400 });
  const { paymentKey, orderId, amount } = parsed.data;

  const order = await loadOrder(orderId);
  if (!order) return NextResponse.json({ error: "주문을 찾을 수 없습니다" }, { status: 404 });
  if (order.status !== "pending_payment") return NextResponse.json({ ok: true, alreadyConfirmed: true });
  // 금액 위변조 방지: 서버에 저장된 금액과 결제 금액이 같아야 승인
  if (order.amount !== amount) return NextResponse.json({ error: "결제 금액이 주문 금액과 다릅니다" }, { status: 400 });

  const secretKey = process.env.TOSS_SECRET_KEY;
  if (!secretKey) return NextResponse.json({ error: "결제 설정이 완료되지 않았습니다" }, { status: 500 });

  const res = await fetch("https://api.tosspayments.com/v1/payments/confirm", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${secretKey}:`).toString("base64")}`,
      "Content-Type": "application/json",
      "Idempotency-Key": `confirm-${orderId}`,
    },
    body: JSON.stringify({ paymentKey, orderId, amount }),
  });
  const result = (await res.json()) as { status?: string; message?: string; code?: string };
  if (!res.ok || result.status !== "DONE") {
    return NextResponse.json({ error: result.message ?? "결제 승인에 실패했습니다", code: result.code }, { status: 400 });
  }

  await saveOrder({ ...order, status: "paid", paymentKey });
  after(() => runPipeline(orderId));
  return NextResponse.json({ ok: true });
}
