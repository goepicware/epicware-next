import "./domination.css";
import { ProposalNameProvider } from "./ProposalNameContext";
import { ZoomDialogProvider } from "./ZoomDialogContext";
import Hero from "./Hero";
import Stats from "./Stats";
import DeliverableGroups from "./deliverables/DeliverableGroups";
import Proof from "./Proof";
import HowItWorks from "./HowItWorks";
import Price from "./Price";
import Questions from "./Questions";
import ClosingCta from "./ClosingCta";

export default function DominationView() {
  return (
    <div className="dom-page">
      <ProposalNameProvider>
        <ZoomDialogProvider>
          <Hero />
          <Stats />
          <DeliverableGroups />
          <Proof />
          <HowItWorks />
          <Price />
          <Questions />
          <ClosingCta />
        </ZoomDialogProvider>
      </ProposalNameProvider>
    </div>
  );
}
