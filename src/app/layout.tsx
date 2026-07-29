import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "玄机阁 · 全品类AI玄学占卜平台",
  description:
    "融合八字命理、紫微斗数、塔罗占卜、星座运势等10+种东西方占卜体系的一站式AI玄学平台。AI深度解读，探索命运奥秘。",
  keywords: [
    "八字命理",
    "紫微斗数",
    "塔罗占卜",
    "星座运势",
    "六爻占卜",
    "梅花易数",
    "奇门遁甲",
    "AI算命",
    "玄学",
    "占卜",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
