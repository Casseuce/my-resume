import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "邓涛 · 个人履历",
  description: "设计思维 × 文字功底 × AI运用 — 邓涛个人履历网站",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
