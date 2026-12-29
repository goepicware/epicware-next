import type { Plan } from "@/lib/pricing-plans";
import PlanCardDesktop from "./PlanCardDesktop";
import PlanCardMobile from "./PlanCardMobile";

export default function PlanCard({ plan, annual }: { plan: Plan; annual: boolean }) {
  return (
    <>
      <div className="plan-card-desktop">
        <PlanCardDesktop plan={plan} annual={annual} />
      </div>
      <div className="plan-card-mobile">
        <PlanCardMobile plan={plan} annual={annual} />
      </div>
    </>
  );
}
