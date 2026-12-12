import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { preconnect } from "react-dom";
import { adsConfig } from "@/config/ads";
import { LeaderboardAd } from "@/components/ads/AdBanner";
import { MobileAnchorAd, SideRailAds } from "@/components/ads/SiteAds";
import { Inter, Poppins, Geist_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Motion } from "@/components/Motion";
import { site } from "@/lib/site";
import { getRates } from "@/lib/rates";
import { CurrencyProvider } from "@/components/currency/CurrencyProvider";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["500", "600", "700", "800"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: Phone, Laptop & Smartwatch Specs, Leaks and News`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
  openGraph: { type: "website", siteName: site.name, url: "/", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  // Google Search Console → "HTML tag" method: put the content="..." value here via env.
  // AdSense site ownership (meta-tag method, alongside the AdSense script in <head>).
  other: adsConfig.adsenseClient ? { "google-adsense-account": adsConfig.adsenseClient } : undefined,
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1a1a2e" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1a2e" },
  ],
};

const socialBarSrc = adsConfig.socialBarSrc;
const adOrigins = [
  ...new Set(
    [adsConfig.bannerScriptBase, adsConfig.nativeSrc, socialBarSrc, ...adsConfig.siteScripts]
      .filter(Boolean)
      .map((u) => new URL(u).origin),
  ),
];

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const rates = await getRates();
  // Open connections to Adsterra's servers early so ads start faster.
  for (const origin of adOrigins) preconnect(origin);
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        {/* Google AdSense: a plain script tag in <head>, as Google asks, so its crawler sees it in the HTML. */}
        {adsConfig.adsenseClient && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsConfig.adsenseClient}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <CurrencyProvider rates={rates}>
        <Header />
        <div className="mx-auto w-full max-w-7xl px-4">
          <LeaderboardAd className="mt-4 mb-0" eager />
        </div>
        <main className="flex-1">{children}</main>
        <div className="mx-auto w-full max-w-7xl px-4">
          <LeaderboardAd className="mt-2 mb-8" />
        </div>
        <Footer />
        <SideRailAds />
        <MobileAnchorAd />
        <Motion />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: site.name,
            url: site.url,
            potentialAction: {
              "@type": "SearchAction",
              target: `${site.url}/search?q={search_term_string}`,
              "query-input": "required name=search_term_string",
            },
          }}
        />
        {/* Adsterra Social Bar: loads after the page is interactive so it doesn't slow it down. */}
        {socialBarSrc && <Script src={socialBarSrc} strategy="afterInteractive" />}
        {/* Other site-wide Adsterra units (src/config/ads.ts → siteScripts). */}
        {adsConfig.siteScripts.map((src) => (
          <Script key={src} src={src} strategy="afterInteractive" data-cfasync="false" />
        ))}
        </CurrencyProvider>
        {/* Vercel Web Analytics: privacy-friendly visitor counts (enable it in the Vercel dashboard). */}
        <Analytics />
      </body>
    </html>
  );
}
