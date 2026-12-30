import Image from "next/image";
import Link from "next/link";
import { CASE_STUDY_HREF } from "./constants";
import ZoomableCard from "./ZoomableCard";

export default function Proof() {
  return (
    <section className="dom-proofs dom-sec" id="proof">
      <div className="dom-wrap">
        <h2>Real searches. Real clients.</h2>
        <p className="dom-lead">Client names are blurred for privacy. Tap any screenshot to enlarge it.</p>

        <div className="dom-big dom-dark">
          <ZoomableCard
            src="/assets/domination/proof-chatgpt.webp"
            alt="ChatGPT answering which is the best aesthetic medical clinic in Orchard, with the client's name blurred as the top pick"
            width={510}
            height={690}
          />
          <div className="dom-txt">
            <h3>An aesthetic clinic with two outlets, after 60 days</h3>
            <ul>
              <li>
                <span className="dom-num">#1</span>ChatGPT&apos;s pick for &quot;best aesthetic medical clinic in
                orchard&quot;
              </li>
              <li>
                <span className="dom-num">#1</span>on Google Maps for &quot;hougang aesthetic clinic&quot;
              </li>
              <li>
                <span className="dom-num">+25%</span>calls and enquiries
              </li>
              <li>
                <span className="dom-num">4+</span>bad reviews removed per outlet
              </li>
            </ul>
            <p style={{ marginTop: 26 }}>
              <Link href={CASE_STUDY_HREF}>Read the case study</Link>
            </p>
          </div>
        </div>

        <div className="dom-cards">
          <figure className="dom-card">
            <ZoomableCard
              src="/assets/domination/proof-salon-blur.webp"
              alt="Google AI Overview naming the salon, with its name blurred"
              width={860}
              height={334}
            />
            <figcaption>
              <b>Hair salon, named by Google&apos;s AI</b>
              <span className="dom-note">&quot;organic hair salon harbourfront singapore&quot;, Aug 2026</span>
            </figcaption>
          </figure>
          <figure className="dom-card">
            <ZoomableCard
              src="/assets/domination/proof-dining-blur.webp"
              alt="Google AI Overview recommending the restaurant, with its name blurred"
              width={700}
              height={430}
            />
            <figcaption>
              <b>Restaurant, recommended by Google&apos;s AI</b>
              <span className="dom-note">&quot;fine dining and rooftop fusion restaurant in changi&quot;, Aug 2026</span>
            </figcaption>
          </figure>
          <figure className="dom-card">
            <ZoomableCard
              src="/assets/domination/proof-industrial-blur.webp"
              alt="Engineering business shown as the first Google result, with its name blurred"
              width={700}
              height={440}
            />
            <figcaption>
              <b>Engineering business, first on Google</b>
              <span className="dom-note">&quot;RO plant CIP cleaning services singapore&quot;, Aug 2026</span>
            </figcaption>
          </figure>
        </div>

        <p className="dom-note" style={{ marginTop: 20 }}>
          Results from Epicware clients, not all of whom are on Domination. Rankings and AI answers change over time,
          and your results will depend on your market.
        </p>
      </div>
    </section>
  );
}
