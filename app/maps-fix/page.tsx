import Nav from "@/components/maps-fix/Nav";
import Hero from "@/components/maps-fix/Hero";
import Pain from "@/components/maps-fix/Pain";
import Deliverables from "@/components/maps-fix/Deliverables";
import HowItWorks from "@/components/maps-fix/HowItWorks";
import Guarantee from "@/components/maps-fix/Guarantee";
import Faq from "@/components/maps-fix/Faq";
import FinalCta from "@/components/maps-fix/FinalCta";
import StickyBar from "@/components/maps-fix/StickyBar";
import ViewContentPixel from "@/components/maps-fix/ViewContentPixel";
import { MAPS_FIX_FAQ } from "@/components/maps-fix/constants";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: MAPS_FIX_FAQ.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function MapsFixPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ViewContentPixel />

      <Nav />
      <Hero />
      <Pain />
      <Deliverables />
      <HowItWorks />
      <Guarantee />
      <Faq />
      <FinalCta />

      <p className="bg-[#0A0F1E] text-white/25 text-[11px] text-center px-6 pb-8">
        Map scans are illustrative examples; rankings vary and are not guaranteed.
      </p>

      <StickyBar />
      {/* Bottom padding so the mobile sticky bar doesn't cover the disclaimer */}
      <div className="h-20 md:hidden bg-[#0A0F1E]" />
    </>
  );
}
