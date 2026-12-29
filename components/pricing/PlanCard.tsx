import type { Plan } from "@/lib/pricing-plans";
import PlanCardDesktop from "./PlanCardDesktop";
import PlanCardMobile from "./PlanCardMobile";

export default function PlanCard({ plan, annual }: { plan: Plan; annual: boolean }) {
  return (
    <>
      <PlanCardDesktop plan={plan} annual={annual} />
      <PlanCardMobile plan={plan} annual={annual} />
    </>
  );
}
