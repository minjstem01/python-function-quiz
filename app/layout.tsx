import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "@kfonts/nexon-lv1-gothic";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "초보자를 위한 파이썬 코딩 학습 · 함수",
  description:
    "def부터 return, SWAP, 디폴트 매개변수까지 눈으로 보며 배우는 파이썬 함수",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${spaceGrotesk.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col relative">
        <div className="ambient-backdrop" aria-hidden="true">
          <div className="ambient-orb ambient-orb--lavender" />
          <div className="ambient-orb ambient-orb--pink" />
          <div className="ambient-orb ambient-orb--sky" />
        </div>
        <SiteHeader />
        <div className="flex flex-1 flex-col">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
