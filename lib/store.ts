// 주문 저장소. Upstash Redis(또는 Vercel KV)가 설정돼 있으면 그걸 쓰고,
// 없으면 메모리에 저장합니다 (로컬 테스트 전용).

const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

type Mem = { data: Map<string, { value: string; expiresAt?: number }> };
const g = globalThis as unknown as { __santaMem?: Mem };
const mem: Mem = (g.__santaMem ??= { data: new Map() });

async function redis(command: (string | number)[]): Promise<unknown> {
  const res = await fetch(url!, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Redis error ${res.status}: ${await res.text()}`);
  const json = (await res.json()) as { result?: unknown; error?: string };
  if (json.error) throw new Error(`Redis error: ${json.error}`);
  return json.result;
}

function memGet(key: string): string | null {
  const item = mem.data.get(key);
  if (!item) return null;
  if (item.expiresAt && item.expiresAt < Date.now()) {
    mem.data.delete(key);
    return null;
  }
  return item.value;
}

export const store = {
  async get<T>(key: string): Promise<T | null> {
    const raw = url ? ((await redis(["GET", key])) as string | null) : memGet(key);
    return raw ? (JSON.parse(raw) as T) : null;
  },

  async set(key: string, value: unknown, ttlSeconds?: number): Promise<void> {
    const raw = JSON.stringify(value);
    if (url) {
      await redis(ttlSeconds ? ["SET", key, raw, "EX", ttlSeconds] : ["SET", key, raw]);
    } else {
      mem.data.set(key, { value: raw, expiresAt: ttlSeconds ? Date.now() + ttlSeconds * 1000 : undefined });
    }
  },

  /** 키가 없을 때만 저장. 저장했으면 true (중복 실행 방지용 잠금) */
  async setIfAbsent(key: string, ttlSeconds: number): Promise<boolean> {
    if (url) return (await redis(["SET", key, "1", "NX", "EX", ttlSeconds])) === "OK";
    if (memGet(key) !== null) return false;
    mem.data.set(key, { value: "1", expiresAt: Date.now() + ttlSeconds * 1000 });
    return true;
  },

  /** 카운터 증가 (요청 횟수 제한용) */
  async incr(key: string, ttlSeconds: number): Promise<number> {
    if (url) {
      const n = (await redis(["INCR", key])) as number;
      if (n === 1) await redis(["EXPIRE", key, ttlSeconds]);
      return n;
    }
    const n = Number(memGet(key) ?? 0) + 1;
    const existing = mem.data.get(key);
    mem.data.set(key, { value: String(n), expiresAt: existing?.expiresAt ?? Date.now() + ttlSeconds * 1000 });
    return n;
  },
};
