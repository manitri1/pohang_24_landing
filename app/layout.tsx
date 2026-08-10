import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";
const title = "POHANG 24/7 — 체류형 관광 콘텐츠 공모전 & 발표회 | 포항";
const description =
  "포항 지역 대학생·크리에이터 대상 'POHANG 24/7' 콘텐츠 공모전 및 발표회. 온라인 상시 접수, 2026-11-03 오프라인 발표회. 지금 참가하세요.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: siteUrl,
    images: [{ url: "/assets/marketing/og-poster.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className="bg-white text-brand-navy antialiased">{children}</body>
    </html>
  );
}
