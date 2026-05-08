import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "AIコンサルワーク | AI・DX推進フリーランス案件プラットフォーム",
  description:
    "AIを活用した業務効率化・DX推進に特化したフリーランス向け案件プラットフォーム。LLM・機械学習・業務設計など高単価案件を多数掲載。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
