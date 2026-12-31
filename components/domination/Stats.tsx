import { DOMINATION_STATS } from "./constants";

/**
 * Static — not animated. Unlike the reference's JS count-up, these four
 * numbers sit outside any `.dom-viz` graphic, and the brief is explicit
 * that only the pieces inside the graphics animate; everything else
 * (headings, deliverables, prices, FAQ answers) is visible without any
 * animation or JavaScript. So these render as plain text.
 */
export default function Stats() {
  return (
    <section className="dom-wrap dom-stats" aria-label="Domination in numbers">
      {DOMINATION_STATS.map((s) => (
        <div key={s.label}>
          <span className="dom-num">{s.value}</span>
          <p>{s.label}</p>
        </div>
      ))}
    </section>
  );
}
