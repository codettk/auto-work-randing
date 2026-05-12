import type { Metadata } from "next";
import { Gowun_Batang, Gaegu } from "next/font/google";
import "./globals.css";

const gowunBatang = Gowun_Batang({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-gowun",
  display: "swap",
});

const gaegu = Gaegu({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-gaegu",
  display: "swap",
});

export const metadata: Metadata = {
  title: "자동화공방 — 단순 반복 업무, 대신 자동화해드립니다",
  description:
    "엑셀 정리, 이메일 발송, 알림톡, 데이터 수집까지. 소상공인과 작은 팀을 위한 맞춤 자동화 솔루션. 30만원~, 평균 7일 납품.",
  keywords: ["자동화", "업무자동화", "소상공인", "엑셀자동화", "알림톡자동화", "RPA"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={`${gowunBatang.variable} ${gaegu.variable}`}>
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
