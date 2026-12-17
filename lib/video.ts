// fal.ai: 산타 이미지 + 목소리 → 입 모양이 맞는 영상

import { fal } from "@fal-ai/client";

fal.config({ credentials: process.env.FAL_KEY });

export const avatarModel = () => process.env.FAL_AVATAR_MODEL || "fal-ai/kling-video/v1/standard/ai-avatar";

export async function uploadAudio(mp3: Buffer): Promise<string> {
  return fal.storage.upload(new Blob([new Uint8Array(mp3)], { type: "audio/mpeg" }));
}

export async function startRender(audioUrl: string): Promise<string> {
  const imageUrl = process.env.SANTA_IMAGE_URL;
  if (!imageUrl) throw new Error("SANTA_IMAGE_URL이 설정되지 않았습니다.");

  const site = process.env.NEXT_PUBLIC_SITE_URL;
  const secret = process.env.FAL_WEBHOOK_SECRET;
  // 로컬(localhost)에서는 웹훅을 받을 수 없으므로 생략하고, 상태 페이지의 확인 요청으로 대신합니다.
  const webhookUrl =
    site && secret && !site.includes("localhost")
      ? `${site}/api/fal/webhook?token=${encodeURIComponent(secret)}`
      : undefined;

  const { request_id } = await fal.queue.submit(avatarModel(), {
    input: {
      image_url: imageUrl,
      audio_url: audioUrl,
      prompt: "A warm, kind Santa Claus talking gently to a child, natural head movement, cozy festive background",
    },
    webhookUrl,
  });
  return request_id;
}

export type RenderCheck = { state: "running" } | { state: "done"; videoUrl: string } | { state: "failed"; error: string };

export async function checkRender(requestId: string): Promise<RenderCheck> {
  const status = await fal.queue.status(avatarModel(), { requestId });
  if (status.status !== "COMPLETED") return { state: "running" };
  try {
    const result = await fal.queue.result(avatarModel(), { requestId });
    const data = result.data as { video?: { url?: string } };
    const videoUrl = data?.video?.url;
    if (!videoUrl) return { state: "failed", error: "영상 결과에 주소가 없습니다." };
    return { state: "done", videoUrl };
  } catch (e) {
    return { state: "failed", error: e instanceof Error ? e.message : String(e) };
  }
}
