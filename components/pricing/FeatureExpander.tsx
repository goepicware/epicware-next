import { FEATURE_DESCRIPTIONS, type FeatureLine } from "@/lib/pricing-plans";

/** One feature line with a "+" that expands to its description — desktop only. */
export default function FeatureExpander({ item, dark }: { item: FeatureLine; dark: boolean }) {
  const description = FEATURE_DESCRIPTIONS[item.label];
  return (
    <details className={`group border-t ${dark ? "border-white/15" : "border-border/60"}`}>
      <summary
        className={`list-none cursor-pointer flex items-center justify-between gap-3 py-[9px] text-[15px] leading-snug marker:content-none [&::-webkit-details-marker]:hidden ${
          item.isNew ? "font-semibold" : "font-normal"
        } ${dark ? "text-white" : "text-foreground/90"}`}
      >
        {item.label}
        <span aria-hidden="true" className={`shrink-0 text-lg ${dark ? "text-white/60" : "text-muted-foreground"}`}>
          <span className="group-open:hidden">+</span>
          <span className="hidden group-open:inline">−</span>
        </span>
      </summary>
      {description && (
        <p className={`pb-3 pr-7 text-sm leading-relaxed ${dark ? "text-white/70" : "text-muted-foreground"}`}>
          {description}
        </p>
      )}
    </details>
  );
}
