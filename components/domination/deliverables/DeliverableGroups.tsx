import { FEATURE_DESCRIPTIONS } from "@/lib/pricing-plans";
import { DOMINATION_PLAN } from "../constants";
import MapScanTabs from "./MapScanTabs";
import AIAnswerGraphic from "./AIAnswerGraphic";
import ReviewsGraphic from "./ReviewsGraphic";
import RememberedGraphic from "./RememberedGraphic";
import FrontDeskGraphic from "./FrontDeskGraphic";
import NumbersScreenshot from "./NumbersScreenshot";

// One-line subheadings under each group's h3 — these aren't deliverable
// data (lib/pricing-plans.ts has no per-group subheading field), so this
// is page copy taken word for word from the approved reference, unlike
// the group heading/items/badge/note below it (data, read from
// DOMINATION_PLAN so it can never drift from /pricing's own wording).
const SUBHEADS: Record<string, string> = {
  found: "Show up when people nearby search for what you sell.",
  cited: "Be one of the few names ChatGPT, Gemini and Google's AI give out.",
  chosen: "Look like the safe choice when people compare you with others.",
  remembered: "Stay in front of the customers you already won.",
  everyLead: "Customers message when you're asleep, busy or closed. Each one gets a reply, and you get the lead.",
  numbers: "Know what we did and what it did for you.",
};

const GRAPHICS: Record<string, React.ComponentType> = {
  found: MapScanTabs,
  cited: AIAnswerGraphic,
  chosen: ReviewsGraphic,
  remembered: RememberedGraphic,
  numbers: NumbersScreenshot,
};

export default function DeliverableGroups() {
  return (
    <div className="dom-wrap dom-sec" id="deliverables">
      <h2>What you receive on Domination</h2>
      <p className="dom-lead">20 deliverables in six groups. Each group does one job for your business.</p>

      {DOMINATION_PLAN.groups.map((group) => {
        // "Get every lead with AI Front Desk" is a single-column "wide"
        // layout (badge/heading/subhead row, demo, then a 3-col deliverable
        // list), not the alternating 2-col panel/text layout the other five
        // groups use — see domination.css's .dom-group-wide rules.
        if (group.key === "everyLead") {
          return (
            <section key={group.key} className="dom-group dom-group-wide" id="front-desk">
              <div className="dom-fd-top">
                <div>
                  {group.badge && <span className="dom-worth">{group.badge}</span>}
                  <h3>{group.heading}</h3>
                </div>
                <p>{SUBHEADS.everyLead}</p>
              </div>
              <FrontDeskGraphic />
              <dl>
                {group.items.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{FEATURE_DESCRIPTIONS[item.label]}</dd>
                  </div>
                ))}
              </dl>
              {group.note && <p className="dom-note">{group.note}</p>}
            </section>
          );
        }

        const Graphic = GRAPHICS[group.key];
        return (
          <section key={group.key} className="dom-group">
            <Graphic />
            <div>
              {group.badge && <span className="dom-worth">{group.badge}</span>}
              <h3>{group.heading}</h3>
              <p>{SUBHEADS[group.key]}</p>
              {group.note && <p className="dom-note" style={{ marginTop: 8 }}>{group.note}</p>}
              <dl>
                {group.items.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{FEATURE_DESCRIPTIONS[item.label]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        );
      })}
    </div>
  );
}
