import { z } from "zod";
import { store } from "@/lib/store";
import { previewLine } from "@/lib/script";
import { synthesize } from "@/lib/tts";

const bodySchema = z.object({ name: z.string().trim().min(1).max(10) });

// 결제 전 무료 미리듣기: 산타가 아이 이름을 불러 주는 짧은 음성
export async function POST(req: Request) {
  const parsed = bodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "아이 이름을 적어 주세요" }, { status: 400 });

  if (!process.env.ELEVENLABS_API_KEY) {
    return Response.json({ error: "미리듣기는 목소리 설정 후 사용할 수 있어요", text: previewLine(parsed.data.name) }, { status: 503 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if ((await store.incr(`rl:preview:${ip}`, 60 * 60)) > 5) {
    return Response.json({ error: "미리듣기는 한 시간에 다섯 번까지 가능해요" }, { status: 429 });
  }

  try {
    const mp3 = await synthesize(previewLine(parsed.data.name));
    return new Response(new Uint8Array(mp3), {
      headers: { "Content-Type": "audio/mpeg", "Cache-Control": "no-store" },
    });
  } catch (e) {
    console.error("preview failed", e);
    return Response.json({ error: "잠시 후 다시 시도해 주세요" }, { status: 502 });
  }
}
