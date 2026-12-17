import { NextResponse } from "next/server";
import { orderName } from "@/lib/order";
import { loadOrder, advanceRender } from "@/lib/pipeline";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let order = await loadOrder(id);
  if (!order) return NextResponse.json({ error: "주문을 찾을 수 없습니다" }, { status: 404 });

  // 웹훅이 늦거나 오지 않아도 상태 페이지가 열려 있으면 여기서 완성 여부를 확인합니다.
  if (order.status === "rendering") {
    try {
      order = await advanceRender(order);
    } catch (e) {
      console.error("advanceRender failed", id, e);
    }
  }

  return NextResponse.json({
    id: order.id,
    status: order.status,
    amount: order.amount,
    orderName: orderName(order.input),
    email: order.input.email,
    childNames: order.input.children.map((c) => c.name),
    videoUrl: order.videoUrl ?? null,
    failed: order.status === "failed",
  });
}
