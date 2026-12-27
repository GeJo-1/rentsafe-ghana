"use client";

import { useId } from "react";

type Props = { label: string; value: string; step: number; onChange: (value: string) => void };

export function MoneyInput({ label, value, step, onChange }: Props) {
  const id = useId();
  const nudge = (by: number) => onChange(String(Math.max(0, Math.round((Number(value || 0) + by) * 100) / 100)));
  const button = "slab size-9 shrink-0 rounded-lg text-lg font-bold active:translate-y-0.5";

  return (
    <div className="text-sm">
      <label htmlFor={id} className="font-semibold">{label}</label>
      <div className="well mt-1 flex items-center gap-2 rounded-xl border border-line p-1.5 focus-within:border-primary">
        <span aria-hidden className="pl-2 font-display text-lg font-bold text-primary">GH₵</span>
        <input
          id={id}
          inputMode="decimal"
          required
          value={value}
          onChange={(event) => /^\d*\.?\d{0,2}$/.test(event.target.value) && onChange(event.target.value)}
          className="w-full min-w-0 bg-transparent text-lg font-bold tabular-nums outline-none"
        />
        <button type="button" aria-label={`Lower by ${step} cedis`} onClick={() => nudge(-step)} className={button}>−</button>
        <button type="button" aria-label={`Raise by ${step} cedis`} onClick={() => nudge(step)} className={button}>+</button>
      </div>
    </div>
  );
}
