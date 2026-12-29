"use client";

import { useTenantId } from "@/components/tenant/session";
import { useState } from "react";
import { History, Pay } from "@/components/payments/pay";
import { BlockPicker } from "@/components/ui/block-picker";
import { save, useDatabase } from "@/lib/data/store";
import { day } from "@/lib/domain/format";
import type { Txn } from "@/lib/domain/payments";
import { historyFor, periodEnd, recordPayment, uncoveredFrom } from "@/lib/domain/rules";

export default function Page() {
  const db = useDatabase();
  const me = useTenantId();
  const name = db.people.find((p) => p.id === me)!.name;
  const [months, setMonths] = useState(1);
  const tenancy = historyFor(db, me).current[0];
  if (!tenancy) return <p className="slab rounded-2xl p-6">You have no current tenancy to pay.</p>;
  const unit = db.units.find((u) => u.id === tenancy.unitId)!;
  const landlord = db.people.find((p) => p.id === db.properties.find((x) => x.id === unit.propertyId)!.ownerId)!.name;
  const from = uncoveredFrom(db, tenancy);
  const to = from && periodEnd(from, months, tenancy.end);

  // The period travels in the key, so a pending payment can be recorded later.
  function record(key: string, amount: number, ref: string) {
    if (!tenancy) return;
    const [, start, end] = key.split("|");
    try {
      save(recordPayment(db, me, { tenancyId: tenancy.id, amount, method: "Mobile Money", from: start, to: end, reference: ref }));
    } catch {}
  }

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="font-display text-3xl font-bold">Rent payments</h1>
      {from && to ? (
        <section className="slab mt-6 rounded-3xl p-5">
          <p className="mb-4 text-sm font-semibold">Next rent from {day(from)}</p>
          <BlockPicker label="Months to pay" value={months} options={[1, 2, 3, 4, 5, 6]} onChange={setMonths} />
          <Pay key={from + months} id={`rent|${from}|${to}`} payer={name} recipient={landlord} purpose={`Rent, ${day(from)} to ${day(to)}`} amount={tenancy.monthlyRent * months} onSuccess={(ref) => record(`rent|${from}|${to}`, tenancy.monthlyRent * months, ref)} />
        </section>
      ) : (
        <p className="mt-6 text-muted">Every month of this tenancy has a payment recorded.</p>
      )}
      <History mine={(t) => t.payer === name} onSettled={(t: Txn) => record(t.key, t.amount, t.ref)} />
    </div>
  );
}
