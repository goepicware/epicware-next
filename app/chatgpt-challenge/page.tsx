import Nav from "@/components/chatgpt-challenge/Nav";
import Hero from "@/components/chatgpt-challenge/Hero";
import Pain from "@/components/chatgpt-challenge/Pain";
import Proof from "@/components/chatgpt-challenge/Proof";
import WhatWeDo from "@/components/chatgpt-challenge/WhatWeDo";
import HowItWorks from "@/components/chatgpt-challenge/HowItWorks";
import Guarantee from "@/components/chatgpt-challenge/Guarantee";
import WhoItsFor from "@/components/chatgpt-challenge/WhoItsFor";
import ApplicationForm from "@/components/chatgpt-challenge/ApplicationForm";
import Faq from "@/components/chatgpt-challenge/Faq";
import FinalCta from "@/components/chatgpt-challenge/FinalCta";
import ViewContentPixel from "@/components/chatgpt-challenge/ViewContentPixel";
import { FAQ, VIDEO_ID } from "@/components/chatgpt-challenge/constants";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const videoSchema = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "Real client result: Atelier By The Bay, ranked by ChatGPT",
  description:
    "Real client result, recorded on screen: Atelier By The Bay goes from not named to named #1 by Google AI Overview, Gemini and ChatGPT for the same search.",
  thumbnailUrl: `https://img.youtube.com/vi/${VIDEO_ID}/maxresdefault.jpg`,
  uploadDate: "2026-12-04T09:00:00+08:00",
  embedUrl: `https://www.youtube.com/embed/${VIDEO_ID}`,
};

export default function ChatGptChallengePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }} />
      <ViewContentPixel />

      <Nav />
      <Hero />
      <Pain />
      <Proof />
      <WhatWeDo />
      <HowItWorks />
      <Guarantee />
      <WhoItsFor />
      <ApplicationForm />
      <Faq />
      <FinalCta />

      <p className="bg-[#111827] text-white/25 text-[11px] text-center px-6 py-8">
        Real client result shown with permission. Results vary and are not guaranteed for every
        business. Epicware is independent and is not affiliated with OpenAI, Google or Gemini.
      </p>
    </>
  );
}
