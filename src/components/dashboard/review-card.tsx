"use client";

import { useState } from "react";
import { save } from "@/lib/data/store";
import { cedis, day } from "@/lib/domain/format";
import { respond } from "@/lib/domain/rules";
import type { Database, Payment } from "@/lib/domain/types";

// A response is permanent, so both choices ask for a second step.
export function ReviewCard({ db, me, payment, label }: { db: Database; me: string; payment: Payment; label: string }) {
  const [step, setStep] = useState<"choose" | "acknowledge" | "dispute">("choose");
  const [reason, setReason] = useState("");

  return (
    <li className="well rounded-2xl p-4">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 font-display text-2xl font-bold tabular-nums">{cedis(payment.amount)}</p>
      <p className="text-sm text-muted">
        {payment.method}, {day(payment.from)} to {day(payment.to)}
        {payment.reference && `, ref ${payment.reference}`}
      </p>
      {payment.evidence && <p className="mt-1 text-sm font-medium">Evidence: {payment.evidence.name}</p>}

      {step === "choose" && (
        <div className="mt-4 flex gap-3">
          <button type="button" onClick={() => setStep("acknowledge")} className="btn-3d rounded-lg px-4 py-2 text-sm font-semibold">
            Acknowledge
          </button>
          <button type="button" onClick={() => setStep("dispute")} className="slab rounded-lg px-4 py-2 text-sm font-semibold">
            Dispute
          </button>
        </div>
      )}

      {step !== "choose" && (
        <form
          className="rise mt-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (step === "dispute" && !reason.trim()) return;
            save(respond(db, me, payment.id, step === "dispute" ? "disputed" : "acknowledged", reason));
          }}
        >
          {step === "dispute" ? (
            <input autoFocus aria-label="What looks wrong?" placeholder="What looks wrong?" maxLength={120} value={reason} onChange={(e) => setReason(e.target.value)} className="w-full rounded-lg border border-line bg-surface px-3 py-2.5" />
          ) : (
            <p className="text-sm">This is added to the shared history and cannot be removed. It is not a legal signature.</p>
          )}
          <div className="mt-3 flex gap-3">
            <button type="submit" disabled={step === "dispute" && !reason.trim()} className="btn-3d rounded-lg px-4 py-2 text-sm font-semibold disabled:opacity-50">
              {step === "dispute" ? "Submit dispute" : "Confirm"}
            </button>
            <button type="button" onClick={() => setStep("choose")} className="px-3 text-sm font-semibold text-muted">
              Cancel
            </button>
          </div>
        </form>
      )}
    </li>
  );
}
