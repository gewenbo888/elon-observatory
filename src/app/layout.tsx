import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { LangProvider } from "@/components/LangProvider";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { TickerBar } from "@/components/TickerBar";

export const metadata: Metadata = {
  metadataBase: new URL("https://elon-observatory.psyverse.fun"),
  title: "Elon Observatory · 马斯克观测站 — A Civilization Control Panel",
  description:
    "An independent bilingual analytical observatory decoding one Twitter/X account's effect on technology, markets, politics, memes, and the trajectory of the internet.",
  keywords: [
    "elon musk", "twitter", "x", "civilization dashboard", "tweet analysis", "meme warfare", "AI", "tesla", "spacex", "neuralink",
    "马斯克", "推特", "X", "迷因", "AI", "特斯拉", "SpaceX",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Elon Observatory · 马斯克观测站" }],
    title: "Elon Observatory · 马斯克观测站",
    description:
      "A civilization control panel: live-feel intelligence dashboard analyzing the highest-leverage individual feed in the post-broadcast era.",
    url: "https://elon-observatory.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "Elon Observatory · 马斯克观测站",
    description: "A civilization control panel for the post-broadcast era.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#05060a" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=IBM+Plex+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+SC:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-bg text-ink antialiased">
        <LangProvider>
          <TickerBar />
          <Nav />
          <main>{children}</main>
          <Footer />
        </LangProvider>
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
