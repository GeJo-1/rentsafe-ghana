"use client";

import { useState } from "react";
import { BlockPicker } from "@/components/ui/block-picker";
import { useDatabase } from "@/lib/data/store";
import { cedis, day } from "@/lib/domain/format";
import { statusOf, tenanciesFor, uncoveredFrom } from "@/lib/domain/rules";

const TODAY = "2026-12-26";
const filters = ["All", "Acknowledged", "Awaiting acknowledgement", "Disputed"];

export default function Page() {
  const db = useDatabase();
  const [filter, setFilter] = useState("All");
  const tenancies = tenanciesFor(db, "yaw");
  const label = (id: string) => {
    const t = db.tenancies.find((x) => x.id === id)!;
    return `${db.people.find((p) => p.id === t.tenantId)!.name}, ${db.units.find((u) => u.id === t.unitId)!.name}`;
  };
  const records = db.payments.filter((p) => tenancies.some((t) => t.id === p.tenancyId)).sort((a, b) => b.from.localeCompare(a.from));
  const shown = records.filter((p) => filter === "All" || statusOf(db, p.id) === filter);
  const gaps = tenancies.filter((t) => !t.ended && t.end >= TODAY).map((t) => ({ t, from: uncoveredFrom(db, t) })).filter((g) => g.from && g.from <= TODAY);

  function download() {
    const rows = [["Tenant and unit", "From", "To", "Amount (GHS)", "Method", "Status"], ...shown.map((p) => [label(p.tenancyId), p.from, p.to, (p.amount / 100).toFixed(2), p.method, statusOf(db, p.id)])];
    const csv = rows.map((r) => r.map((c) => `"${c.replace(/^[=+\-@]/, "'$&").replaceAll('"', '""')}"`).join(",")).join("\r\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv" }));
    link.download = "rentsafe-portfolio-payments.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-display text-3xl font-bold">Portfolio payments</h1>
      <ul className="mt-6 grid grid-cols-3 gap-4">
        {filters.slice(1).map((status) => (
          <li key={status} className="slab rounded-2xl p-4">
            <p className="font-display text-3xl font-bold">{records.filter((p) => statusOf(db, p.id) === status).length}</p>
            <p className="break-words text-xs font-semibold">{status.replace(" acknowledgement", "")}</p>
          </li>
        ))}
      </ul>
      <section className="slab mt-6 rounded-3xl p-5">
        <h2 className="font-display text-xl font-semibold">No rent record covering today</h2>
        {gaps.length === 0 && <p className="mt-2 text-sm text-muted">Every current tenancy has a record.</p>}
        {gaps.map(({ t, from }) => (
          <p key={t.id} className="mt-2 text-sm"><strong>{label(t.id)}</strong>: since {day(from!)}</p>
        ))}
        <p className="mt-3 text-xs text-muted">A missing or disputed record is not proof that money is owed. Check with both parties.</p>
      </section>
      <div className="mt-6"><BlockPicker label="Show" value={filter} options={filters.map((f) => f)} onChange={setFilter} /></div>
      <button type="button" onClick={download} className="btn-3d mt-4 rounded-lg px-4 py-2 text-sm font-semibold">Export CSV</button>
      <ul className="mt-5 space-y-3">
        {shown.map((p) => (
          <li key={p.id} className="slab rounded-2xl p-4 text-sm">
            <p className="font-semibold">{cedis(p.amount)}, {statusOf(db, p.id)}</p>
            <p className="text-muted">{label(p.tenancyId)}. {day(p.from)} to {day(p.to)}, {p.method}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
