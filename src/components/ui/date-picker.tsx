"use client";

import { useState } from "react";
import { day } from "@/lib/domain/format";

const iso = (y: number, m: number, d: number) => new Date(Date.UTC(y, m, d)).toISOString().slice(0, 10);

export function DatePicker({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState(() => new Date(value));
  const y = view.getUTCFullYear();
  const m = view.getUTCMonth();
  const blanks = (new Date(Date.UTC(y, m, 1)).getUTCDay() + 6) % 7; // weeks start on Monday
  const count = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  const step = (months: number) => setView(new Date(Date.UTC(y, m + months, 1)));
  const arrow = "slab size-9 rounded-lg font-bold";

  return (
    <div
      className="relative text-sm"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <span className="font-semibold">{label}</span>
      <button type="button" aria-label={`${label}: ${day(value)}`} aria-expanded={open} onClick={() => setOpen(!open)} className="slab mt-1 block w-full rounded-xl px-4 py-3 text-left font-semibold">
        {day(value)}
      </button>
      {open && (
        <div role="dialog" aria-label={`Choose ${label}`} tabIndex={-1} className="slab rise absolute left-0 top-full z-20 mt-3 w-72 rounded-2xl rounded-tr-none p-3">
          <div className="flex items-center justify-between gap-1">
            <button type="button" aria-label="Previous year" onClick={() => step(-12)} className={arrow}>«</button>
            <button type="button" aria-label="Previous month" onClick={() => step(-1)} className={arrow}>‹</button>
            <span aria-live="polite" className="flex-1 text-center font-display font-bold">
              {view.toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" })}
            </span>
            <button type="button" aria-label="Next month" onClick={() => step(1)} className={arrow}>›</button>
            <button type="button" aria-label="Next year" onClick={() => step(12)} className={arrow}>»</button>
          </div>
          <div className="mt-3 grid grid-cols-7 gap-1 text-center">
            {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
              <span key={d} className="text-xs font-semibold text-muted">{d}</span>
            ))}
            {Array.from({ length: blanks }, (_, i) => <span key={`b${i}`} />)}
            {Array.from({ length: count }, (_, i) => {
              const date = iso(y, m, i + 1);
              return (
                <button key={date} type="button" aria-label={day(date)} aria-pressed={date === value} onClick={() => { onChange(date); setOpen(false); }} className={`h-8 rounded-lg font-semibold ${date === value ? "btn-3d" : "hover:bg-line"}`}>
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
