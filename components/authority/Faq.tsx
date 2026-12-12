import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AUTHORITY_FAQ } from "./constants";

export default function Faq() {
  return (
    <section className="py-16 lg:py-24 section-gradient-2">
      <div className="container mx-auto px-6 max-w-2xl">
        <h2 className="font-display font-bold text-foreground leading-tight text-center mb-10 text-[1.9rem] lg:text-[2.5rem]">
          Frequently asked questions
        </h2>

        <Accordion type="single" collapsible className="rounded-2xl border border-border/60 bg-card px-5">
          {AUTHORITY_FAQ.map((item, i) => (
            <AccordionItem key={item.q} value={`item-${i}`} className="border-border/60 last:border-b-0">
              <AccordionTrigger className="text-left text-foreground font-semibold text-sm">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
