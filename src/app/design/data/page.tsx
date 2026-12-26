"use client";

import { useState } from "react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { resetData, save, useDatabase } from "@/lib/data/store";
import { cedis, day } from "@/lib/domain/format";
import { canRespond, paidUpTo, respond, statusOf, tenanciesFor } from "@/lib/domain/rules";

const colours = {
  "Awaiting acknowledgement": "text-warn",
  Acknowledged: "text-primary",
  Disputed: "text-danger",
  Corrected: "text-muted",
};

export default function DataPage() {
  const db = useDatabase();
  const [me, setMe] = useState("ama");
  const [reasons, setReasons] = useState<Record<string, string>>({});
  const tenancies = tenanciesFor(db, me);

  return (
    <main className="mx-auto max-w-3xl px-5 py-10">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-3xl font-bold">Data workbench</h1>
        <ThemeToggle />
      </header>
      <p className="mt-3 text-muted">A developer page with sample data. Switch person to see what each one sees.</p>

      <div className="mt-6 flex flex-wrap gap-3">
        {db.people.map((person) => (
          <button
            key={person.id}
            type="button"
            aria-pressed={me === person.id}
            onClick={() => setMe(person.id)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold ${me === person.id ? "btn-3d" : "slab"}`}
          >
            {person.name} ({person.role})
          </button>
        ))}
      </div>

      {tenancies.map((tenancy) => {
        const unit = db.units.find((u) => u.id === tenancy.unitId)!;
        const property = db.properties.find((p) => p.id === unit.propertyId)!;
        const recorded = paidUpTo(db, tenancy);
        const agreed = paidUpTo(db, tenancy, true);
        return (
          <section key={tenancy.id} className="slab mt-8 rounded-2xl p-5">
            <h2 className="font-display text-xl font-semibold">
              {unit.name}, {property.name}
            </h2>
            <p className="mt-1 text-sm text-muted">
              Recorded up to {recorded ? day(recorded) : "nothing yet"}. Acknowledged up to {agreed ? day(agreed) : "nothing yet"}.
            </p>
            <ul className="mt-4 space-y-4">
              {db.payments
                .filter((p) => p.tenancyId === tenancy.id)
                .map((payment) => {
                  const status = statusOf(db, payment.id);
                  const reason = reasons[payment.id] ?? "";
                  return (
                    <li key={payment.id} className="well rounded-xl p-4">
                      <p className="font-semibold">{cedis(payment.amount)}</p>
                      <p className="text-sm text-muted">
                        {day(payment.from)} to {day(payment.to)}
                      </p>
                      <p className={`mt-1 text-sm font-bold ${colours[status]}`}>{status}</p>
                      {canRespond(db, me, payment) && status === "Awaiting acknowledgement" && (
                        <div className="mt-3 flex flex-wrap gap-3">
                          <button type="button" onClick={() => save(respond(db, me, payment.id, "acknowledged"))} className="btn-3d rounded-lg px-4 py-2 text-sm font-semibold">
                            Acknowledge
                          </button>
                          <input
                            aria-label="Reason for dispute"
                            placeholder="What looks wrong?"
                            value={reason}
                            onChange={(event) => setReasons({ ...reasons, [payment.id]: event.target.value })}
                            className="min-w-0 flex-1 rounded-lg border border-line bg-surface px-3"
                          />
                          <button
                            type="button"
                            disabled={!reason.trim()}
                            onClick={() => save(respond(db, me, payment.id, "disputed", reason))}
                            className="slab rounded-lg px-4 py-2 text-sm font-semibold disabled:opacity-50"
                          >
                            Dispute
                          </button>
                        </div>
                      )}
                    </li>
                  );
                })}
            </ul>
          </section>
        );
      })}

      <button type="button" onClick={resetData} className="slab mt-8 rounded-lg px-4 py-2 text-sm font-semibold">
        Reset sample data
      </button>
    </main>
  );
}
