import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "内容监控工具原型",
  description: "按分类管理内容监控、AI 报告与监控设置的 Next.js 前端原型"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
