import { DOMINATION_PLAN } from "./constants";

const STEPS = [
  {
    n: 1,
    h: "We agree your 3 keywords",
    p: "On a strategy call, we pick the searches that bring you the right customers.",
  },
  {
    n: 2,
    h: "We fix what's holding you back",
    p: "Your Google profile, your website and how AI reads your business. We connect AI Front Desk too.",
  },
  {
    n: 3,
    h: "We build every month",
    p: "Posts, articles, links and review work go out. Your strategist shows you what moved.",
  },
];

export default function HowItWorks() {
  return (
    <section className="dom-wrap dom-sec">
      <h2>How it works</h2>
      <ul className="dom-steps">
        {STEPS.map((s) => (
          <li key={s.n}>
            <span className="dom-num">{s.n}</span>
            <div>
              <h3>{s.h}</h3>
              <p>{s.p}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="dom-guar">
        <p>{DOMINATION_PLAN.guarantee}</p>
        <small>An agreed keyword is a phrase your customers type or ask, such as &quot;facial near me&quot;. We agree all three with you at the start.</small>
      </div>
    </section>
  );
}
