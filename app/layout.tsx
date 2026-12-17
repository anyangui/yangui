import type { Metadata } from "next";
import { Noto_Sans_KR, Gowun_Batang } from "next/font/google";
import "./globals.css";

const sans = Noto_Sans_KR({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-sans", preload: false });
const serif = Gowun_Batang({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-serif", preload: false });

export const metadata: Metadata = {
  title: "산타의 영상 편지 | 우리 아이 이름을 불러 주는 산타",
  description: "아이 이름과 올해 잘한 일을 적으면, 산타 할아버지가 직접 이름을 부르며 칭찬해 주는 영상 편지를 만들어 드려요.",
  openGraph: {
    title: "산타의 영상 편지",
    description: "우리 아이 이름을 불러 주고, 올해 잘한 일을 칭찬해 주는 산타 영상",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
