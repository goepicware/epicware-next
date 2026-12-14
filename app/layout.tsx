import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import ClientLayoutWrapper from "@/components/layout/ClientLayoutWrapper";
import ClickIdCapture from "@/components/tracking/ClickIdCapture";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { getLiveCountryServices } from "@/lib/site/content";
import { COUNTRIES } from "@/lib/site/countries";
import { PAGED_SERVICES } from "@/lib/site/services";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });

// Legacy Meta Pixel, kept firing alongside the current one (NEXT_PUBLIC_META_PIXEL_ID)
// so historical ad audiences tied to this pixel keep collecting data. Pixel IDs are public.
const LEGACY_META_PIXEL_ID = "1607409017146467";

export const metadata: Metadata = {
  title: {
    default: "Epicware — AI-Powered Growth Platform for Local Businesses",
    template: "%s | Epicware",
  },
  description:
    "Epicware helps local businesses in Singapore rank higher on Google Maps, get more reviews, and grow with AI-powered SEO services and software.",
  metadataBase: new URL("https://www.epicware.ai"),
  openGraph: {
    type: "website",
    locale: "en_SG",
    url: "https://www.epicware.ai",
    siteName: "Epicware",
    images: [{ url: "/assets/HeroBanner-og.jpg", width: 1448, height: 1086, alt: "Epicware" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  verification: {
    google: "NjG_Wh00tYPPsSJYwfw-PG0uKI7r6Nr6eQK87I_bZ7Q",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const liveCountryServices = getLiveCountryServices(
    COUNTRIES.map((c) => c.slug),
    PAGED_SERVICES.map((s) => s.slug)
  );

  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.clarity.ms" />
        <link rel="preconnect" href="https://scripts.clarity.ms" />
        <link rel="preconnect" href="https://connect.facebook.net" />
        <link rel="preconnect" href="https://bzrcdn.openai.com" />
      </head>
      <body className="font-sans antialiased">
        {/* Meta Pixel noscript fallback — for browsers with JS disabled */}
        {process.env.NEXT_PUBLIC_META_PIXEL_ID && (
          <noscript>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              height="1"
              width="1"
              style={{ display: "none" }}
              src={`https://www.facebook.com/tr?id=${process.env.NEXT_PUBLIC_META_PIXEL_ID}&ev=PageView&noscript=1`}
              alt=""
            />
          </noscript>
        )}
        {/* Legacy Meta Pixel noscript fallback */}
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${LEGACY_META_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>
        <ClickIdCapture />
        <ClientLayoutWrapper liveCountryServices={liveCountryServices}>{children}</ClientLayoutWrapper>
        <SpeedInsights />
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-7F3MHETL6F"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-7F3MHETL6F');
            gtag('config', 'AW-18302464942');
          `}
        </Script>
        {/* Microsoft Clarity */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","xtz7ugpkxl");`}
        </Script>
        {/* Meta Pixel — base init only; PageView fired via trackPageView() hook for dedup.
            Inits both the current pixel and the legacy one; fbq('track', ...) with no
            explicit pixel ID fires for every inited pixel, so trackPageView() needs no changes. */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');${process.env.NEXT_PUBLIC_META_PIXEL_ID ? `fbq('init','${process.env.NEXT_PUBLIC_META_PIXEL_ID}');` : ""}fbq('init','${LEGACY_META_PIXEL_ID}');`}
        </Script>
        {/* OpenAI Ads Manager Pixel */}
        <Script id="openai-ads-pixel" strategy="afterInteractive">
          {`!function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;var j=d.createElement(s);j.async=1;j.src=u;var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(j,f);}(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");oaiq("init",{pixelId:"Qc9zxPE686qnPVhBJzUQWq"});`}
        </Script>
      </body>
    </html>
  );
}
