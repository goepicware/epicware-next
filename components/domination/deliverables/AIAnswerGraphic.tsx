"use client";

import { useProposalName } from "../ProposalNameContext";
import { useScrollReveal } from "../useScrollReveal";

export default function AIAnswerGraphic() {
  const name = useProposalName();
  const businessName = name || "Your Business";
  const { ref, on } = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={ref} className={`dom-panel dom-black dom-viz ${on ? "dom-on" : ""}`}>
      <p className="dom-bub dom-ask" data-a>
        Who should I go to near me?
      </p>
      <p className="dom-bub dom-ans" data-a style={{ "--d": ".7s" } as React.CSSProperties}>
        I&apos;d start with <mark className="dom-mark">{businessName}</mark>. They are well reviewed, close to you and
        clear about what they offer.
      </p>
      <p data-a style={{ "--d": "1.4s", marginTop: 8 } as React.CSSProperties}>
        What AI reads before it names you:
      </p>
      <div className="dom-src">
        <div data-a style={{ "--d": "1.7s" } as React.CSSProperties}>
          <b>Your website</b>Set up so AI understands it
        </div>
        <div data-a style={{ "--d": "1.95s" } as React.CSSProperties}>
          <b>Your articles</b>10 new ones a month
        </div>
        <div data-a style={{ "--d": "2.2s" } as React.CSSProperties}>
          <b>Other sites</b>Quality links to you
        </div>
      </div>
      <p className="dom-note">Illustration of an AI answer. Real client answers are in the results below.</p>
    </div>
  );
}
