"use client";

import { useId, useState } from "react";
import { CALCULATOR_DEFAULTS } from "./constants";

function formatDollars(n: number): string {
  return `$${Math.round(n).toLocaleString("en-SG")}`;
}

interface SliderRowProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (value: number) => void;
}

function SliderRow({ label, value, min, max, step, display, onChange }: SliderRowProps) {
  const id = useId();
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <label htmlFor={id} className="text-sm font-semibold text-foreground">
          {label}
        </label>
        <span className="text-sm font-bold text-primary tabular-nums">{display}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 rounded-full bg-muted accent-[var(--primary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      />
    </div>
  );
}

export default function Calculator() {
  const [customersLost, setCustomersLost] = useState(CALCULATOR_DEFAULTS.customersLost.value);
  const [winRate, setWinRate] = useState(CALCULATOR_DEFAULTS.winRate.value);
  const [averageSale, setAverageSale] = useState(CALCULATOR_DEFAULTS.averageSale.value);

  const monthly = customersLost * (winRate / 100) * averageSale;
  const yearly = monthly * 12;

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-6 max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-widest text-primary mb-4 text-center">
          WHAT IT ADDS UP TO
        </p>
        <h2 className="font-display font-bold text-foreground leading-tight text-center mb-10 text-[1.9rem] lg:text-[2.5rem]">
          Every missed customer is a sale for someone else.
        </h2>

        <div className="rounded-2xl border border-border/60 bg-card p-6 lg:p-8">
          <SliderRow
            label="Customers lost a month"
            value={customersLost}
            min={CALCULATOR_DEFAULTS.customersLost.min}
            max={CALCULATOR_DEFAULTS.customersLost.max}
            step={CALCULATOR_DEFAULTS.customersLost.step}
            display={String(customersLost)}
            onChange={setCustomersLost}
          />
          <SliderRow
            label="Win rate"
            value={winRate}
            min={CALCULATOR_DEFAULTS.winRate.min}
            max={CALCULATOR_DEFAULTS.winRate.max}
            step={CALCULATOR_DEFAULTS.winRate.step}
            display={`${winRate}%`}
            onChange={setWinRate}
          />
          <SliderRow
            label="Average sale"
            value={averageSale}
            min={CALCULATOR_DEFAULTS.averageSale.min}
            max={CALCULATOR_DEFAULTS.averageSale.max}
            step={CALCULATOR_DEFAULTS.averageSale.step}
            display={formatDollars(averageSale)}
            onChange={setAverageSale}
          />

          <div className="mt-8 pt-6 border-t border-border/40 text-center" aria-live="polite">
            <p className="text-sm text-muted-foreground mb-1">You could be losing</p>
            <p className="font-display font-bold text-foreground text-3xl lg:text-4xl mb-1">
              {formatDollars(monthly)}
              <span className="text-base text-muted-foreground font-normal">/month</span>
            </p>
            <p className="text-muted-foreground text-sm mb-4">
              {formatDollars(yearly)} a year
            </p>
            <p className="text-xs text-muted-foreground font-mono">
              {customersLost} x {winRate}% x {formatDollars(averageSale)}
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-5">
          Example figures. We work out your real number together on the call.
        </p>
      </div>
    </section>
  );
}
