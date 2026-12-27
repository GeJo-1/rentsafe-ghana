"use client";

import Link from "next/link";
import { useState } from "react";
import { ReviewCard } from "@/components/dashboard/review-card";
import { IconTile, type IconName } from "@/components/icons";
import { BlockPicker } from "@/components/ui/block-picker";
import { MoneyInput } from "@/components/ui/money-input";
import { SetupPanel } from "./setup-panel";
import { save, useDatabase } from "@/lib/data/store";
import { cedis, day } from "@/lib/domain/format";
import { canRespond, correctPayment, sideOf, statusOf, tenanciesFor } from "@/lib/domain/rules";
import type { Database, Payment } from "@/lib/domain/types";

type Kind = "Payments" | "Repairs" | "Inspections";
type Entry = { id: string; at: string; kind: Kind; icon: IconName; title: string; detail: string; payment?: Payment };

function entriesFor(db: Database, tenancyId: string): Entry[] {
  const payments: Entry[] = db.payments.filter((p) => p.tenancyId === tenancyId).map((p) => ({
    id: p.id, at: p.recordedAt, kind: "Payments", icon: "payment", payment: p,
    title: `${p.corrects ? "Correction: " : ""}${cedis(p.amount)}, ${statusOf(db, p.id)}`,
    detail: `${p.method}, ${day(p.from)} to ${day(p.to)}`,
  }));
  const repairs: Entry[] = db.maintenance.filter((m) => m.tenancyId === tenancyId).map((m) => ({
    id: m.id, at: m.openedAt, kind: "Repairs", icon: "maintenance", title: m.title, detail: `${m.status}, ${m.priority} priority`,
  }));
  const inspections: Entry[] = db.inspections.filter((i) => i.tenancyId === tenancyId).map((i) => ({
    id: i.id, at: i.date, kind: "Inspections", icon: "inspection", title: `${i.type} inspection`, detail: day(i.date),
  }));
  return [...payments, ...repairs, ...inspections].sort((a, b) => b.at.localeCompare(a.at));
}

function download(name: string, rows: string[][]) {
  // Quote every cell, and stop spreadsheet programs from running text as a formula.
  const csv = rows.map((r) => r.map((c) => `"${c.replace(/^[=+\-@]/, "'$&").replaceAll('"', '""')}"`).join(",")).join("\r\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv" }));
  link.download = name;
  link.click();
  URL.revokeObjectURL(link.href);
}

function Correction({ db, me, payment, onDone }: { db: Database; me: string; payment: Payment; onDone: () => void }) {
  const [amount, setAmount] = useState(String(payment.amount / 100));
  return (
    <form className="mt-4 space-y-3 print:hidden" onSubmit={(e) => {
      e.preventDefault();
      const value = Math.round(Number(amount) * 100);
      if (value <= 0) return;
      save(correctPayment(db, me, payment.id, value));
      onDone();
    }}>
      <MoneyInput label="Corrected amount" value={amount} step={100} onChange={setAmount} />
      <button className="btn-3d rounded-lg px-4 py-2 text-sm font-semibold">Add correction</button>
    </form>
  );
}

export function TenancyRecord({ me, tenancyId }: { me: string; tenancyId: string }) {
  const db = useDatabase();
  const [filter, setFilter] = useState<"All" | Kind>("All");
  const [toast, setToast] = useState("");
  const tenancy = db.tenancies.find((t) => t.id === tenancyId);
  const side = sideOf(db, me, tenancyId);
  if (!tenancy || !side) return <p className="slab rounded-2xl p-6">You do not have access to this tenancy.</p>;

  const unit = db.units.find((u) => u.id === tenancy.unitId)!;
  const property = db.properties.find((p) => p.id === unit.propertyId)!;
  const tenant = db.people.find((p) => p.id === tenancy.tenantId)!;
  const all = entriesFor(db, tenancyId);
  const shown = all.filter((e) => filter === "All" || e.kind === filter);

  function announce(text: string) {
    setToast(text);
    setTimeout(() => setToast(""), 3500);
  }

  return (
    <>
      <h1 className="font-display text-3xl font-bold">{unit.name}, {property.name}</h1>
      <p className="mt-1 text-muted">
        {tenant.name}, {day(tenancy.start)} to {day(tenancy.end)}, {cedis(tenancy.monthlyRent)} a month. Sample data.
      </p>

      {side === "landlord" && (
        <nav aria-label="Choose tenancy" className="mt-5 flex flex-wrap gap-3 print:hidden">
          {tenanciesFor(db, me).map((t) => (
            <Link key={t.id} href={`/landlord/tenancies/${t.id}`} className={`rounded-lg px-4 py-2 text-sm font-semibold ${t.id === tenancyId ? "btn-3d" : "slab"}`}>
              {db.people.find((p) => p.id === t.tenantId)?.name}
            </Link>
          ))}
        </nav>
      )}

      <SetupPanel key={tenancyId} db={db} me={me} tenancy={tenancy} landlord={side === "landlord"} />

      <div className="mt-6 flex flex-wrap items-end justify-between gap-4 print:hidden">
        <div className="w-full max-w-md">
          <BlockPicker label="Show" value={filter} options={["All", "Payments", "Repairs", "Inspections"]} onChange={setFilter} />
        </div>
        <div className="flex gap-3">
          <button type="button" className="btn-3d rounded-lg px-4 py-2.5 text-sm font-semibold" onClick={() => {
            download(`rentsafe-${tenancyId}.csv`, [["Date", "Type", "Entry", "Details"], ...shown.map((e) => [day(e.at), e.kind, e.title, e.detail])]);
            announce(`Exported ${shown.length} entries`);
          }}>
            Export CSV
          </button>
          <button type="button" className="slab rounded-lg px-4 py-2.5 text-sm font-semibold" onClick={() => window.print()}>
            Print or save PDF
          </button>
        </div>
      </div>

      <ol className="mt-8 space-y-6 border-l-4 border-line pl-6">
        {shown.map((entry) => {
          const p = entry.payment;
          const responses = p ? db.responses.filter((r) => r.paymentId === p.id) : [];
          const canCorrect = p && statusOf(db, p.id) === "Disputed" && sideOf(db, p.recordedBy, tenancyId) === side;
          return (
            <li key={entry.id} className="slab rise break-inside-avoid rounded-2xl p-5">
              <div className="flex gap-4">
                <IconTile name={entry.icon} size={42} />
                <div>
                  <p className="font-semibold">{entry.title}</p>
                  <p className="text-sm text-muted">{day(entry.at)}. {entry.detail}</p>
                  {responses.map((r) => (
                    <p key={r.id} className="mt-1 text-sm">
                      {db.people.find((x) => x.id === r.by)?.name} {r.kind} on {day(r.at)}{r.note && `: “${r.note}”`}
                    </p>
                  ))}
                </div>
              </div>
              {p && canRespond(db, me, p) && statusOf(db, p.id) === "Awaiting acknowledgement" && (
                <ul className="mt-4 print:hidden"><ReviewCard db={db} me={me} payment={p} label="Your response" /></ul>
              )}
              {canCorrect && <Correction db={db} me={me} payment={p} onDone={() => announce("Correction added. The original is kept.")} />}
            </li>
          );
        })}
        {shown.length === 0 && <li className="text-muted">No entries of this kind yet.</li>}
      </ol>

      <p role="status" className={toast ? "slab rise fixed bottom-24 right-5 z-30 rounded-xl px-5 py-4 text-sm font-semibold lg:bottom-6" : "sr-only"}>{toast}</p>
    </>
  );
}
