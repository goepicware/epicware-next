import type { Metadata } from "next";

const TITLE = "The 48-Hour ChatGPT Ranking Challenge | Ranked on ChatGPT or Full Refund | Epicware";
const DESCRIPTION =
  "Pick one search your customers type into ChatGPT. We get your business recommended in 48 hours or refund you in full. Apply to qualify.";

export const metadata: Metadata = {
  // absolute: TITLE already ends in "| Epicware"; the root "%s | Epicware"
  // template would otherwise repeat the brand.
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "https://www.epicware.ai/chatgpt-challenge" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.epicware.ai/chatgpt-challenge",
    siteName: "Epicware",
    type: "website",
    images: [{ url: "/assets/HeroBanner-og.jpg", width: 1448, height: 1086, alt: "Epicware" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/assets/HeroBanner-og.jpg"],
    title: TITLE,
    description: DESCRIPTION,
  },
};

// Standalone layout — simple nav instead of the global header/footer,
// matching this repo's other offer landing pages (see /maps-fix, /audit-landing).
export default function ChatGptChallengeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
