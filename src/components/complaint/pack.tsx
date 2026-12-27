"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Select } from "@/components/ui/select";
import { useDatabase } from "@/lib/data/store";
import { cedis, day } from "@/lib/domain/format";
import { documentsFor, issueStatus, statusOf, tenanciesFor } from "@/lib/domain/rules";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-6 border-t border-line pt-4 text-sm">
      <h2 className="mb-2 font-display text-lg font-bold">{title}</h2>
      {children}
    </section>
  );
}

export function ComplaintPack({ me, role }: { me: string; role: "tenant" | "landlord" }) {
  const db = useDatabase();
  const mine = tenanciesFor(db, me);
  const issues = (db.issues ?? []).filter((i) => mine.some((t) => t.id === i.tenancyId));
  const [chosen, setChosen] = useState("");
  const [outcome, setOutcome] = useState("");
  const value = (id: string, title: string) => `${id}: ${title}`;
  const issue = issues.find((i) => value(i.id, i.title) === chosen) ?? issues[0];

  if (!issue)
    return (
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 font-display text-3xl font-bold">Complaint pack</h1>
        <p className="slab rounded-2xl p-6">
          A complaint pack is built from a recorded issue. <Link href={`/${role}/issues`} className="font-semibold text-primary underline">Record one first.</Link>
        </p>
      </div>
    );

  const tenancy = db.tenancies.find((t) => t.id === issue.tenancyId)!;
  const unit = db.units.find((u) => u.id === tenancy.unitId)!;
  const property = db.properties.find((p) => p.id === unit.propertyId)!;
  const name = (id: string) => db.people.find((p) => p.id === id)?.name;
  const payments = db.payments.filter((p) => p.tenancyId === tenancy.id);
  const inspections = db.inspections.filter((i) => i.tenancyId === tenancy.id);
  const files = documentsFor(db, me).filter((d) => d.tenancyId === tenancy.id && !d.privateToSide);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="space-y-4 print:hidden">
        <h1 className="font-display text-3xl font-bold">Complaint pack</h1>
        <Select label="Issue" value={value(issue.id, issue.title)} options={issues.map((i) => ({ value: value(i.id, i.title), icon: "disputed" as const }))} onChange={setChosen} />
        <label className="block text-sm font-semibold">
          What outcome are you asking for?
          <textarea rows={3} maxLength={500} value={outcome} onChange={(e) => setOutcome(e.target.value)} className="field" />
        </label>
        <button type="button" onClick={() => window.print()} className="btn-3d rounded-lg px-5 py-3 text-sm font-semibold">
          Print or save PDF
        </button>
      </div>

      <article className="slab mt-8 rounded-3xl p-6 print:shadow-none">
        <p className="rounded-lg border-2 border-warn p-3 text-sm font-bold text-warn">Prepared in RentSafe. NOT submitted to or accepted by the Rent Control Department.</p>
        <h2 className="mt-4 font-display text-2xl font-bold">{issue.title}</h2>
        <p className="text-sm text-muted">Reference {issue.id}, {issue.category}, {issueStatus(db, issue)}</p>

        <Section title="Parties and property">
          <p>Landlord: {name(property.ownerId)}. Tenant: {name(tenancy.tenantId)}.</p>
          <p>{unit.name}, {property.name}, {property.area}.</p>
          <p>{day(tenancy.start)} to {day(tenancy.end)}, {cedis(tenancy.monthlyRent)} a month, {tenancy.advanceMonths} months’ advance.</p>
        </Section>
        <Section title="Account of events">
          <p>{name(issue.raisedBy)}, {day(issue.raisedAt)}: {issue.description}</p>
          <p className="mt-1 text-muted">This is one party’s account and has not been verified.</p>
          {outcome && <p className="mt-2"><strong>Outcome sought:</strong> {outcome}</p>}
        </Section>
        <Section title="Attempts to resolve">
          {issue.events.length === 0 && <p>None recorded.</p>}
          {issue.events.map((e, i) => (
            <p key={i}>{day(e.at)}, {name(e.by)} ({e.kind}): {e.text || "no comment"}</p>
          ))}
        </Section>
        <Section title="Payment records">
          {payments.map((p) => (
            <p key={p.id}>{day(p.from)} to {day(p.to)}: {cedis(p.amount)}, {p.method}, {statusOf(db, p.id)}</p>
          ))}
        </Section>
        <Section title="Inspections">
          {inspections.map((i) => (
            <p key={i.id}>{i.type}, {day(i.date)}. {i.responses?.at(-1)?.kind ?? "No response recorded"}</p>
          ))}
        </Section>
        <Section title="Files to attach separately">
          {files.length === 0 && <p>None in the library.</p>}
          {files.map((f) => (
            <p key={f.id}>{f.category}: {f.title}</p>
          ))}
        </Section>
      </article>

      <aside className="slab mt-8 !block rounded-3xl p-6 text-sm print:!hidden">
        <h2 className="font-display text-lg font-bold">Filing it yourself</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Go to the Rent Control office for the area where the property is, or check the online portal at <a className="text-primary underline" href="https://rentcontrol.mwh.gov.gh" target="_blank" rel="noreferrer">rentcontrol.mwh.gov.gh</a>.</li>
          <li>Take your agreement, receipts, Mobile Money or bank records, messages, the other party’s name and contact, and the property’s location.</li>
          <li>Ask whether your rent card is required.</li>
          <li>Reported phone numbers: 0302 670 406, 0302 670 399, 027 833 1950.</li>
        </ul>
        <p className="mt-3 text-muted">Compiled from published reports in December 2026, not from Rent Control directly. Confirm before you rely on it. This is not legal advice.</p>
      </aside>
    </div>
  );
}
