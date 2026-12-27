"use client";

import { useState } from "react";
import { save } from "@/lib/data/store";
import { advanceRepair, REPAIR_STAGES } from "@/lib/domain/rules";
import type { Database, Maintenance } from "@/lib/domain/types";

type Props = { db: Database; me: string; repairs: Maintenance[]; label: (tenancyId: string) => string };

export function RepairList({ db, me, repairs, label }: Props) {
  const [notes, setNotes] = useState<Record<string, string>>({});
  if (repairs.length === 0) return <p className="text-muted">No open repairs.</p>;

  return (
    <ul className="space-y-4">
      {repairs.map((repair) => {
        const stage = REPAIR_STAGES.indexOf(repair.status);
        const next = REPAIR_STAGES[stage + 1];
        return (
          <li key={repair.id} className="well rounded-xl p-3">
            <p className="text-sm font-semibold">{repair.title}</p>
            <p className="text-xs text-muted">{repair.priority} priority, {label(repair.tenancyId)}</p>
            <div role="img" aria-label={`Status: ${repair.status}`} className="mt-3 flex gap-1">
              {REPAIR_STAGES.map((name, i) => (
                <span key={name} className={`h-2.5 flex-1 rounded ${i <= stage ? "bg-primary shadow-[0_3px_0_var(--edge-primary)]" : "bg-line"}`} />
              ))}
            </div>
            <p className="mt-2 text-xs font-bold">{repair.status}</p>
            {next && (
              <form
                className="mt-2"
                onSubmit={(event) => {
                  event.preventDefault();
                  save(advanceRepair(db, me, repair.id, notes[repair.id] ?? ""));
                  setNotes({ ...notes, [repair.id]: "" });
                }}
              >
                <input aria-label={`Update for ${repair.title}`} placeholder="Add an update (optional)" maxLength={120} value={notes[repair.id] ?? ""} onChange={(e) => setNotes({ ...notes, [repair.id]: e.target.value })} className="field text-sm" />
                <button className="btn-3d mt-3 rounded-lg px-3 py-2 text-xs font-semibold">Mark as {next.toLowerCase()}</button>
              </form>
            )}
          </li>
        );
      })}
    </ul>
  );
}
