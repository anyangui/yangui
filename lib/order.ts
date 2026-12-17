import { z } from "zod";

const text = (max: number) => z.string().trim().max(max);

export const childSchema = z.object({
  name: text(10).min(1, "아이 이름을 적어 주세요"),
  age: z.coerce.number().int().min(1).max(15).optional(),
});

export const orderInputSchema = z.object({
  email: z.string().trim().email("메일 주소를 확인해 주세요").max(100),
  children: z.array(childSchema).min(1).max(3),
  goodThings: text(300).min(2, "올해 잘한 일을 적어 주세요"),
  wish: text(100).optional().default(""),
  extra: text(200).optional().default(""), // 반려동물, 친구, 가족 이야기 등
  encourage: text(150).optional().default(""), // 내년에 응원할 점
});

export type OrderInput = z.infer<typeof orderInputSchema>;

export type OrderStatus =
  | "pending_payment" // 주문서 작성, 결제 전
  | "paid" // 결제 완료, 제작 대기
  | "writing" // 대본 쓰는 중
  | "voicing" // 목소리 만드는 중
  | "rendering" // 영상 만드는 중
  | "done"
  | "failed";

export type Order = {
  id: string;
  createdAt: string;
  input: OrderInput;
  amount: number;
  status: OrderStatus;
  paymentKey?: string;
  script?: string;
  audioUrl?: string;
  falRequestId?: string;
  videoUrl?: string;
  error?: string;
  emailedAt?: string;
};

const PRICE_BASE = Number(process.env.PRICE_BASE ?? 19900);
const PRICE_PER_SIBLING = Number(process.env.PRICE_PER_SIBLING ?? 5000);

export function priceFor(input: Pick<OrderInput, "children">): number {
  return PRICE_BASE + PRICE_PER_SIBLING * (input.children.length - 1);
}

export function orderName(input: Pick<OrderInput, "children">): string {
  const names = input.children.map((c) => c.name).join(", ");
  return `산타 영상 편지 (${names})`.slice(0, 100);
}

export const orderKey = (id: string) => `order:${id}`;
export const falKey = (requestId: string) => `fal:${requestId}`;
