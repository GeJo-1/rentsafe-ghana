"use client";

import Link from "next/link";
import { Panel } from "@/components/dashboard/panel";
import { RepairForm } from "@/components/dashboard/repair-form";
import { ReviewCard } from "@/components/dashboard/review-card";
import { Gallery } from "@/components/media/gallery";
import { TenancyRecord } from "@/components/record/tenancy-record";
import { useTenantId } from "@/components/tenant/session";
import { useDatabase } from "@/lib/data/store";
import { day } from "@/lib/domain/format";
import { canRespond, historyFor, statusOf } from "@/lib/domain/rules";

function useHome() {
  const db = useDatabase();
  const me = useTenantId();
  return { db, me, tenancy: historyFor(db, me).current[0] };
}
const none = <p className="slab rounded-2xl p-6">You have no current tenancy.</p>;

export function MyProperty() {
  const { db, tenancy } = useHome();
  if (!tenancy) return none;
  const unit = db.units.find((u) => u.id === tenancy.unitId)!;
  const property = db.properties.find((p) => p.id === unit.propertyId)!;
  const name = (id?: string) => db.people.find((p) => p.id === id)?.name;
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-display text-3xl font-bold">{unit.name}, {property.name}</h1>
      <p className="text-muted">{property.area}</p>
      <p className="mt-3 text-sm">Landlord: {name(property.ownerId)}{property.managerId && `. Managed by ${name(property.managerId)}`}</p>
      <Gallery owner={`unit:${unit.id}`} title="Your unit" />
      <Gallery owner={`property:${property.id}`} title="Building and grounds" />
    </div>
  );
}

export function MyRepairs() {
  const { db, me, tenancy } = useHome();
  if (!tenancy) return none;
  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <h1 className="font-display text-3xl font-bold">Maintenance</h1>
      {db.maintenance.filter((m) => m.tenancyId === tenancy.id).reverse().map((m) => (
        <div key={m.id} className="slab rounded-2xl p-4 text-sm">
          <p className="font-semibold">{m.title}</p>
          <p className="text-muted">{m.status}, {m.priority} priority, opened {day(m.openedAt)}</p>
          {m.updates?.map((u) => <p key={u.at + u.status}>{u.status}{u.note && `: ${u.note}`}</p>)}
        </div>
      ))}
      <Panel title="Report a repair"><RepairForm db={db} me={me} tenancyId={tenancy.id} /></Panel>
    </div>
  );
}

export function MyRecords() {
  const { me, tenancy } = useHome();
  return tenancy ? <TenancyRecord key={tenancy.id} me={me} tenancyId={tenancy.id} /> : none;
}

export function Acknowledgements() {
  const { db, me, tenancy } = useHome();
  if (!tenancy) return none;
  const waiting = db.payments.filter((p) => p.tenancyId === tenancy.id && statusOf(db, p.id) === "Awaiting acknowledgement" && canRespond(db, me, p));
  const given = db.responses.filter((r) => r.by === me);
  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <h1 className="font-display text-3xl font-bold">Acknowledgements</h1>
      <Panel title="Waiting for you">
        {waiting.length === 0 && <p className="text-muted">Nothing is waiting.</p>}
        <ul className="space-y-4">{waiting.map((p) => <ReviewCard key={p.id} db={db} me={me} payment={p} label="Recorded by your landlord’s side" />)}</ul>
        <p className="mt-3 text-sm">Inspection reports are answered under <Link href="/tenant/inspections" className="text-primary underline">Inspections</Link>.</p>
      </Panel>
      <Panel title="Your past responses">
        {given.length === 0 && <p className="text-muted">None yet.</p>}
        {given.map((r) => <p key={r.id} className="text-sm">{day(r.at)}: {r.kind}{r.note && `, “${r.note}”`}</p>)}
      </Panel>
    </div>
  );
}
