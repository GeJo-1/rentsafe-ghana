"use client";

import { useState, type KeyboardEvent } from "react";
import { IconTile, type IconName } from "@/components/icons";

type Feature = { id: string; icon: IconName; name: string; summary: string; rows: [string, string][] };

const features: Feature[] = [
  { id: "agreement", icon: "agreement", name: "Tenancy agreements", summary: "Keep the signed agreement and its key terms where both sides can read them.", rows: [["Term", "1 Jan 2026 to 31 Dec 2027"], ["Rent", "GH₵ 1,200 a month"], ["Advance", "6 months"]] },
  { id: "payments", icon: "payment", name: "Rent payment records", summary: "Every payment shows its amount, method and the months it covers.", rows: [["Amount", "GH₵ 7,200.00"], ["Method", "Mobile Money"], ["Paid up to", "30 June 2027"]] },
  { id: "evidence", icon: "evidence", name: "Payment evidence", summary: "Attach receipts and transaction references to the payment they support.", rows: [["Receipt", "momo-receipt.jpg"], ["Reference", "SAMPLE-4821"], ["Network check", "Not verified by RentSafe"]] },
  { id: "inspections", icon: "inspection", name: "Property inspections", summary: "Record the condition of each room at move-in and move-out.", rows: [["Living room", "Good"], ["Kitchen", "Cracked floor tile"], ["Photos", "6 attached"]] },
  { id: "maintenance", icon: "maintenance", name: "Maintenance requests", summary: "Report an issue once and follow it until it is fixed.", rows: [["Issue", "Leaking kitchen tap"], ["Priority", "Medium"], ["Status", "In progress"]] },
  { id: "shared", icon: "shared", name: "Shared records", summary: "Both parties can acknowledge an entry or flag it for correction.", rows: [["Recorded by", "Kofi, tenant"], ["Reviewed by", "Ama, landlord"], ["Status", "Acknowledged"]] },
  { id: "documents", icon: "documents", name: "Document management", summary: "File documents by type and see who is allowed to open each one.", rows: [["Agreement", "Landlord and tenant"], ["Inspection report", "Landlord and tenant"], ["Owner’s notes", "Landlord only"]] },
  { id: "history", icon: "timeline", name: "Activity history", summary: "A dated trail shows who did what, in order.", rows: [["12 Dec, 9:14", "Payment recorded"], ["12 Dec, 9:16", "Receipt attached"], ["13 Dec, 8:02", "Acknowledged"]] },
];

export function Features() {
  const [index, setIndex] = useState(0);
  const current = features[index];

  // Arrow keys move between tabs, as keyboard users expect.
  function onKeyDown(event: KeyboardEvent) {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (index + step + features.length) % features.length;
    setIndex(next);
    document.getElementById(`tab-${features[next].id}`)?.focus();
  }

  return (
    <section id="features" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20">
      <h2 className="font-display text-3xl font-bold sm:text-4xl">One tenancy file. Everything in it.</h2>
      <p className="mt-3 text-muted">Pick a tab to look inside. The details shown are sample data.</p>

      <div className="mt-10 grid gap-8 lg:grid-cols-[19rem_1fr]">
        <div role="tablist" aria-label="Features" onKeyDown={onKeyDown} className="grid grid-cols-4 gap-3 lg:grid-cols-1">
          {features.map((feature, i) => (
            <button
              key={feature.id}
              id={`tab-${feature.id}`}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-controls="feature-panel"
              aria-label={feature.name}
              tabIndex={i === index ? 0 : -1}
              onClick={() => setIndex(i)}
              className={`flex items-center justify-center gap-3 rounded-xl p-2 text-left text-sm font-semibold transition lg:justify-start ${
                i === index ? "slab lg:translate-x-3" : "text-muted hover:text-ink"
              }`}
            >
              <IconTile name={feature.icon} size={38} />
              <span className="hidden lg:inline">{feature.name}</span>
            </button>
          ))}
        </div>

        <div className="relative [perspective:1200px]">
          <div aria-hidden className="slab absolute inset-0 translate-x-2 translate-y-3 rounded-3xl" />
          <div key={current.id} id="feature-panel" role="tabpanel" aria-labelledby={`tab-${current.id}`} tabIndex={0} className="slab turn relative h-full rounded-3xl p-6 sm:p-10">
            <IconTile name={current.icon} size={72} />
            <h3 className="mt-7 font-display text-2xl font-bold sm:text-3xl">{current.name}</h3>
            <p className="mt-3 max-w-md text-muted">{current.summary}</p>
            <dl className="well mt-8 divide-y divide-line rounded-2xl px-5">
              {current.rows.map(([label, value]) => (
                <div key={label} className="flex flex-wrap justify-between gap-2 py-4 text-sm">
                  <dt className="text-muted">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
