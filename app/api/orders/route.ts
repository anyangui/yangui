import { NextResponse } from "next/server";
import { orderInputSchema, priceFor, orderName, type Order } from "@/lib/order";
import { saveOrder } from "@/lib/pipeline";

export async function POST(req: Request) {
  const parsed = orderInputSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "입력값을 확인해 주세요" }, { status: 400 });
  }
  const order: Order = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    input: parsed.data,
    amount: priceFor(parsed.data),
    status: "pending_payment",
  };
  await saveOrder(order);
  return NextResponse.json({ id: order.id, amount: order.amount, orderName: orderName(order.input) });
}
