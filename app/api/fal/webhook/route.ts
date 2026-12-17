import { NextResponse } from "next/server";
import { store } from "@/lib/store";
import { falKey } from "@/lib/order";
import { loadOrder, advanceRender } from "@/lib/pipeline";

// fal.ai가 영상 완성 시 호출합니다. 본문의 결과는 믿지 않고, 요청 ID로 fal에 직접 결과를 다시 조회합니다.
export async function POST(req: Request) {
  const token = new URL(req.url).searchParams.get("token");
  if (!process.env.FAL_WEBHOOK_SECRET || token !== process.env.FAL_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const body = (await req.json().catch(() => null)) as { request_id?: string } | null;
  const requestId = body?.request_id;
  if (!requestId) return NextResponse.json({ ok: true });

  const orderId = await store.get<string>(falKey(requestId));
  const order = orderId ? await loadOrder(orderId) : null;
  if (order) await advanceRender(order);
  return NextResponse.json({ ok: true });
}
