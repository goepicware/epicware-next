export default function BillingToggle({
  annual,
  onChange,
}: {
  annual: boolean;
  onChange: (annual: boolean) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Billing"
      className="inline-flex p-[5px] rounded-full bg-muted"
    >
      <button
        type="button"
        onClick={() => onChange(false)}
        aria-pressed={!annual}
        className={`min-h-11 px-[22px] rounded-full font-semibold text-sm transition-colors ${
          !annual ? "bg-white text-foreground shadow-sm" : "bg-transparent text-muted-foreground"
        }`}
      >
        Monthly
      </button>
      <button
        type="button"
        onClick={() => onChange(true)}
        aria-pressed={annual}
        className={`min-h-11 px-[22px] rounded-full font-semibold text-sm transition-colors ${
          annual ? "bg-white text-foreground shadow-sm" : "bg-transparent text-muted-foreground"
        }`}
      >
        Annual, save 15%
      </button>
    </div>
  );
}
