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
import { FAQ } from "@/components/chatgpt-challenge/constants";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function ChatGptChallengePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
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
