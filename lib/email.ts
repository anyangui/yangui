// Resend로 완성 영상 안내 메일 발송

import type { Order } from "./order";

/** 보냈으면 true, 메일 설정이 없어 건너뛰었으면 false */
export async function sendVideoEmail(order: Order): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("RESEND_API_KEY가 없어 메일을 보내지 않았습니다.", order.id);
    return false;
  }
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "";
  const names = order.input.children.map((c) => c.name).join(", ");
  const link = `${site}/status/${order.id}`;

  const html = `
  <div style="font-family:'Apple SD Gothic Neo','Malgun Gothic',sans-serif;max-width:520px;margin:0 auto;padding:32px 24px;color:#2b1d14">
    <h1 style="font-size:22px;margin:0 0 12px">🎅 ${names}에게 산타 할아버지의 편지가 도착했어요</h1>
    <p style="line-height:1.7;margin:0 0 24px">주문해 주셔서 감사합니다. 아래 버튼을 누르면 영상을 보고 내려받을 수 있어요.<br/>아이와 함께 보시기 전에 먼저 한 번 확인해 주세요.</p>
    <p style="margin:0 0 28px"><a href="${link}" style="display:inline-block;background:#c8102e;color:#fff;text-decoration:none;padding:14px 22px;border-radius:999px;font-weight:700">영상 보러 가기</a></p>
    <p style="font-size:13px;color:#7a6658;line-height:1.6">영상 주소: <a href="${order.videoUrl}">${order.videoUrl}</a><br/>문제가 있으면 이 메일에 답장해 주세요.</p>
  </div>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.MAIL_FROM || "Santa <onboarding@resend.dev>",
      to: [order.input.email],
      subject: `🎅 ${names}에게 산타 할아버지의 영상 편지가 도착했어요`,
      html,
    }),
  });
  if (!res.ok) throw new Error(`메일 발송 실패 ${res.status}: ${await res.text()}`);
  return true;
}
