import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The 48-Hour Maps Fix | Google Business Profile Fix for $299",
  description:
    "Your Google Business Profile, fully fixed in 48 hours for $299 one-time. Audit, rebuild, map scan, 30 days of posts. 48 hours or your money back.",
  alternates: { canonical: "https://www.epicware.ai/maps-fix" },
  openGraph: {
    title: "The 48-Hour Maps Fix | Google Business Profile Fix for $299 | Epicware",
    description:
      "Your Google Business Profile, fully fixed in 48 hours for $299 one-time. Audit, rebuild, map scan, 30 days of posts. 48 hours or your money back.",
    url: "https://www.epicware.ai/maps-fix",
    siteName: "Epicware",
    type: "website",
    images: [{ url: "/assets/HeroBanner-og.jpg", width: 1448, height: 1086, alt: "Epicware" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/assets/HeroBanner-og.jpg"],
    title: "The 48-Hour Maps Fix | Google Business Profile Fix for $299 | Epicware",
    description:
      "Your Google Business Profile, fully fixed in 48 hours for $299 one-time. Audit, rebuild, map scan, 30 days of posts. 48 hours or your money back.",
  },
};

// Standalone layout — simple nav instead of the global header/footer,
// matching this repo's other offer landing pages (see /audit-landing).
export default function MapsFixLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
