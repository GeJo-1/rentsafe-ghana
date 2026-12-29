"use client";

import { useTenantId } from "@/components/tenant/session";
import { useState } from "react";
import { TenancyRecord } from "@/components/record/tenancy-record";
import { useDatabase } from "@/lib/data/store";
import { day } from "@/lib/domain/format";
import { historyFor } from "@/lib/domain/rules";

export default function Page() {
  const db = useDatabase();
  const me = useTenantId();
  const { current, previous } = historyFor(db, me);
  const [chosen, setChosen] = useState("");
  const open = [...current, ...previous].find((t) => t.id === chosen) ?? current[0] ?? previous[0];

  return (
    <>
      <h1 className="font-display text-3xl font-bold print:hidden">My rental history</h1>
      {([["Current", current], ["Previous", previous]] as const).map(([title, list]) => (
        <section key={title} className="mt-5 print:hidden">
          <h2 className="font-display text-xl font-semibold">{title}</h2>
          {list.length === 0 && <p className="text-sm text-muted">None.</p>}
          <div className="mt-2 flex flex-wrap gap-3">
            {list.map((t) => {
              const unit = db.units.find((u) => u.id === t.unitId)!;
              const property = db.properties.find((p) => p.id === unit.propertyId)!;
              return (
                <button key={t.id} type="button" aria-pressed={open?.id === t.id} onClick={() => setChosen(t.id)} className={`rounded-xl px-4 py-3 text-left text-sm ${open?.id === t.id ? "btn-3d" : "slab"}`}>
                  <span className="block font-bold">{unit.name}, {property.name}</span>
                  {db.people.find((p) => p.id === property.ownerId)?.name}, {day(t.start)} to {day(t.end)}
                </button>
              );
            })}
          </div>
        </section>
      ))}
      {open && <div className="mt-8"><TenancyRecord key={open.id} me={me} tenancyId={open.id} /></div>}
    </>
  );
}
