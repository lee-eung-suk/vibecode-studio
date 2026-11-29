import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vibecode Studio - 응석쌤의 수업 도구",
  description: "바이브코딩으로 만든 초등 수업 도구들을 한 곳에서 만나보세요.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div
          id="eungsuk-badge"
          className="fixed top-1.5 left-1/2 -translate-x-1/2 z-[2147483647] pointer-events-none rounded-full bg-black/55 px-3 py-1.5 text-[13px] font-bold leading-none tracking-wider text-white whitespace-nowrap"
        >
          응석쌤
        </div>
        {children}
        <Script src="https://ssamzip.vercel.app/views.js" data-key="vibecode-studio-tau" strategy="afterInteractive" />
      </body>
    </html>
  );
}
