"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

type Child = { name: string; age: string };

export default function OrderForm({ priceBase, pricePerSibling }: { priceBase: number; pricePerSibling: number }) {
  const router = useRouter();
  const [children, setChildren] = useState<Child[]>([{ name: "", age: "" }]);
  const [email, setEmail] = useState("");
  const [goodThings, setGoodThings] = useState("");
  const [wish, setWish] = useState("");
  const [extra, setExtra] = useState("");
  const [encourage, setEncourage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [previewState, setPreviewState] = useState<"idle" | "loading" | "playing">("idle");
  const [previewMsg, setPreviewMsg] = useState("");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const total = priceBase + pricePerSibling * (children.length - 1);
  const won = (n: number) => n.toLocaleString("ko-KR") + "원";

  function updateChild(i: number, patch: Partial<Child>) {
    setChildren((prev) => prev.map((c, idx) => (idx === i ? { ...c, ...patch } : c)));
  }

  async function playPreview() {
    const name = children[0].name.trim();
    if (!name) {
      setPreviewMsg("아이 이름을 먼저 적어 주세요.");
      return;
    }
    setPreviewState("loading");
    setPreviewMsg("");
    try {
      const res = await fetch("/api/preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setPreviewMsg(data.text ? `“${data.text}”` : data.error ?? "미리듣기를 불러오지 못했어요.");
        setPreviewState("idle");
        return;
      }
      const url = URL.createObjectURL(await res.blob());
      audioRef.current?.pause();
      const audio = new Audio(url);
      audioRef.current = audio;
      audio.onended = () => setPreviewState("idle");
      await audio.play();
      setPreviewState("playing");
    } catch {
      setPreviewMsg("미리듣기를 불러오지 못했어요.");
      setPreviewState("idle");
    }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          children: children.map((c) => ({ name: c.name, age: c.age ? Number(c.age) : undefined })),
          goodThings,
          wish,
          extra,
          encourage,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "주문서를 저장하지 못했어요.");
      router.push(`/order/${data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "잠시 후 다시 시도해 주세요.");
      setSubmitting(false);
    }
  }

  return (
    <form className="card" onSubmit={submit}>
      <div className="field">
        <label>아이 이름과 나이</label>
        {children.map((c, i) => (
          <div className="child-row" key={i}>
            <input
              className="input"
              placeholder={i === 0 ? "예: 민준" : "형제·자매 이름"}
              value={c.name}
              maxLength={10}
              required
              onChange={(e) => updateChild(i, { name: e.target.value })}
              aria-label={`아이 ${i + 1} 이름`}
            />
            <input
              className="input"
              type="number"
              min={1}
              max={15}
              placeholder="나이"
              value={c.age}
              onChange={(e) => updateChild(i, { age: e.target.value })}
              aria-label={`아이 ${i + 1} 나이`}
            />
            {i > 0 ? (
              <button type="button" className="remove-btn" onClick={() => setChildren((p) => p.filter((_, idx) => idx !== i))} aria-label="삭제">
                ✕
              </button>
            ) : (
              <span />
            )}
          </div>
        ))}
        {children.length < 3 && (
          <button type="button" className="link-btn" onClick={() => setChildren((p) => [...p, { name: "", age: "" }])}>
            + 형제·자매 함께 넣기 (+{won(pricePerSibling)})
          </button>
        )}
      </div>

      <div className="preview-box">
        <button type="button" className="small-btn" onClick={playPreview} disabled={previewState === "loading"}>
          {previewState === "loading" ? "불러오는 중…" : previewState === "playing" ? "다시 듣기" : "▶ 무료로 미리 듣기"}
        </button>
        <span>{previewMsg || "결제 전에 산타가 우리 아이 이름을 부르는 목소리를 들어 보세요."}</span>
      </div>

      <div className="field">
        <label>
          올해 잘한 일 <span className="hint">구체적일수록 아이가 깜짝 놀라요</span>
        </label>
        <textarea
          className="input"
          placeholder="예: 처음으로 혼자 자전거를 탔어요. 동생한테 장난감을 양보했어요. 유치원 발표회에서 씩씩하게 노래했어요."
          value={goodThings}
          maxLength={300}
          required
          onChange={(e) => setGoodThings(e.target.value)}
        />
      </div>

      <div className="field">
        <label>
          갖고 싶은 선물·소원 <span className="hint">선택</span>
        </label>
        <input className="input" placeholder="예: 공룡 레고" value={wish} maxLength={100} onChange={(e) => setWish(e.target.value)} />
      </div>

      <div className="field">
        <label>
          반려동물·가족·친구 이야기 <span className="hint">선택</span>
        </label>
        <input
          className="input"
          placeholder="예: 강아지 콩이와 매일 산책해요. 할머니를 많이 좋아해요."
          value={extra}
          maxLength={200}
          onChange={(e) => setExtra(e.target.value)}
        />
      </div>

      <div className="field">
        <label>
          내년에 응원하고 싶은 점 <span className="hint">선택, 꾸중 대신 따뜻하게 말해 줘요</span>
        </label>
        <input
          className="input"
          placeholder="예: 채소도 골고루 먹기, 일찍 자기"
          value={encourage}
          maxLength={150}
          onChange={(e) => setEncourage(e.target.value)}
        />
      </div>

      <div className="field">
        <label>영상 받을 메일 주소</label>
        <input className="input" type="email" placeholder="parent@example.com" value={email} required onChange={(e) => setEmail(e.target.value)} />
      </div>

      <div className="total">
        <span className="muted">결제 금액</span>
        <strong>{won(total)}</strong>
      </div>
      <button className="btn block" disabled={submitting}>
        {submitting ? "주문서 저장 중…" : "결제하고 영상 받기"}
      </button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
