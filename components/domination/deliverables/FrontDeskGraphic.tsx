"use client";

import { useProposalName } from "../ProposalNameContext";
import { useScrollReveal } from "../useScrollReveal";

export default function FrontDeskGraphic() {
  const name = useProposalName();
  const businessName = name || "Your Business";
  const { ref, on } = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={ref} className={`dom-panel dom-viz ${on ? "dom-on" : ""}`}>
      <div className="dom-chat">
        <time>11:42 PM, you&apos;re asleep</time>
        <p data-a style={{ "--d": ".2s" } as React.CSSProperties}>
          Hi, do you have anything this Saturday?
        </p>
        <p className="dom-us" data-a style={{ "--d": "1s" } as React.CSSProperties}>
          Hi! Thanks for messaging {businessName}. What would you like to come in for?
        </p>
        <p data-a style={{ "--d": "1.8s" } as React.CSSProperties}>
          First visit, for two.
        </p>
      </div>
      <ul className="dom-leads">
        <li>Leads saved tonight</li>
        <li data-a style={{ "--d": "2.4s" } as React.CSSProperties}>
          Saturday visit, for two<span>WhatsApp</span>
        </li>
        <li data-a style={{ "--d": "2.6s" } as React.CSSProperties}>
          Asked about prices<span>Web chat</span>
        </li>
        <li data-a style={{ "--d": "2.8s" } as React.CSSProperties}>
          Wants a call back<span>Web form</span>
        </li>
      </ul>
      <p className="dom-note">Illustration with sample enquiries.</p>
    </div>
  );
}
