// 결제 완료 → 대본 → 목소리 → 영상 → 메일

import { store } from "./store";
import { type Order, orderKey, falKey } from "./order";
import { writeSantaScript, previewLine } from "./script";
import { synthesize } from "./tts";
import { uploadAudio, startRender, checkRender } from "./video";
import { sendVideoEmail } from "./email";
import { callName } from "./korean";

const FAKE = process.env.DEV_FAKE_PIPELINE === "1";
const FAKE_VIDEO = "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4";
const ORDER_TTL = 60 * 60 * 24 * 90; // 90일 보관

export async function saveOrder(order: Order) {
  await store.set(orderKey(order.id), order, ORDER_TTL);
}

export async function loadOrder(id: string) {
  return store.get<Order>(orderKey(id));
}

async function update(id: string, patch: Partial<Order>): Promise<Order> {
  const current = await loadOrder(id);
  if (!current) throw new Error(`주문을 찾을 수 없습니다: ${id}`);
  const next = { ...current, ...patch };
  await saveOrder(next);
  return next;
}

/** 결제 확인 직후 한 번 실행. 영상 제작 요청까지 보내고 끝납니다 (완성은 웹훅/상태 확인이 처리). */
export async function runPipeline(id: string): Promise<void> {
  if (!(await store.setIfAbsent(`lock:pipeline:${id}`, 60 * 30))) return; // 중복 실행 방지
  try {
    let order = await update(id, { status: "writing" });

    const script = FAKE
      ? `${previewLine(order.input.children[0].name)} ${callName(order.input.children[0].name)}, 메리 크리스마스!`
      : await writeSantaScript(order.input);
    order = await update(id, { script, status: "voicing" });

    if (FAKE) {
      await update(id, { status: "rendering", falRequestId: `fake:${Date.now()}` });
      return;
    }

    const audioUrl = await uploadAudio(await synthesize(script));
    order = await update(id, { audioUrl, status: "rendering" });

    const falRequestId = await startRender(audioUrl);
    await store.set(falKey(falRequestId), id, ORDER_TTL);
    await update(id, { falRequestId });
  } catch (e) {
    console.error("pipeline failed", id, e);
    await update(id, { status: "failed", error: e instanceof Error ? e.message : String(e) });
  }
}

/** 영상 제작 상태 확인. 완성됐으면 저장하고 메일을 보냅니다. 여러 번 불려도 안전합니다. */
export async function advanceRender(order: Order): Promise<Order> {
  if (order.status !== "rendering" || !order.falRequestId) return order;

  let check;
  if (order.falRequestId.startsWith("fake:")) {
    const startedAt = Number(order.falRequestId.slice(5));
    check = Date.now() - startedAt > 8000 ? { state: "done" as const, videoUrl: FAKE_VIDEO } : { state: "running" as const };
  } else {
    check = await checkRender(order.falRequestId);
  }

  if (check.state === "running") return order;
  if (check.state === "failed") return update(order.id, { status: "failed", error: check.error });

  const done = await update(order.id, { status: "done", videoUrl: check.videoUrl });
  if (await store.setIfAbsent(`lock:email:${order.id}`, ORDER_TTL)) {
    try {
      if (await sendVideoEmail(done)) return update(order.id, { emailedAt: new Date().toISOString() });
    } catch (e) {
      console.error("email failed", order.id, e);
    }
  }
  return done;
}
