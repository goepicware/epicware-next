import { DOMINATION_FAQ } from "./faq";

export default function Questions() {
  return (
    <section className="dom-wrap dom-sec dom-faq" id="questions">
      <h2 style={{ marginBottom: 28 }}>Questions</h2>
      {DOMINATION_FAQ.map((item, i) => (
        <details key={item.q} open={i === 0}>
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </section>
  );
}
