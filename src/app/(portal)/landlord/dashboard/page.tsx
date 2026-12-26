"use client";

import { Panel } from "@/components/dashboard/panel";
import { RentCover } from "@/components/dashboard/rent-cover";
import { ReviewCard } from "@/components/dashboard/review-card";
import { IconTile, type IconName } from "@/components/icons";
import { resetData, useDatabase } from "@/lib/data/store";
import { day } from "@/lib/domain/format";
import { activityFor, canRespond, isActive, statusOf, tenanciesFor, uncoveredFrom } from "@/lib/domain/rules";

const ME = "ama";
const TODAY = "2026-12-26"; // the sample data is frozen at this date

export default function LandlordDashboard() {
  const db = useDatabase();
  const properties = db.properties.filter((p) => p.ownerId === ME);
  const units = db.units.filter((u) => properties.some((p) => p.id === u.propertyId));
  const tenancies = tenanciesFor(db, ME);
  const active = tenancies.filter((t) => isActive(t, TODAY));
  const ids = new Set(tenancies.map((t) => t.id));

  const name = (personId?: string) => db.people.find((p) => p.id === personId)?.name ?? "";
  const unitName = (unitId: string) => {
    const unit = db.units.find((u) => u.id === unitId)!;
    return `${unit.name}, ${db.properties.find((p) => p.id === unit.propertyId)!.name}`;
  };
  const label = (tenancyId: string) => {
    const tenancy = db.tenancies.find((t) => t.id === tenancyId)!;
    return `${name(tenancy.tenantId)}, ${unitName(tenancy.unitId)}`;
  };

  const payments = db.payments.filter((p) => ids.has(p.tenancyId));
  const toReview = payments.filter((p) => statusOf(db, p.id) === "Awaiting acknowledgement" && canRespond(db, ME, p));
  const disputed = payments.filter((p) => statusOf(db, p.id) === "Disputed");
  const repairs = db.maintenance.filter((m) => ids.has(m.tenancyId) && m.status !== "Completed" && m.status !== "Closed");
  const inspections = db.inspections.filter((i) => ids.has(i.tenancyId)).sort((a, b) => b.date.localeCompare(a.date));
  const due = active
    .map((tenancy) => ({ tenancy, from: uncoveredFrom(db, tenancy) }))
    .filter((d) => d.from !== null)
    .sort((a, b) => a.from!.localeCompare(b.from!));

  const stats: [IconName, string, number, string][] = [
    ["property", "Properties", properties.length, `${units.length} units`],
    ["tenant", "Occupied units", active.length, `${units.length - active.length} vacant`],
    ["payment", "To review", toReview.length, `${disputed.length} disputed`],
    ["maintenance", "Open repairs", repairs.length, `${repairs.filter((r) => r.priority === "High").length} high priority`],
  ];

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold sm:text-4xl">Good to see you, Ama</h1>
          <p className="mt-1 text-muted">Sample data as at {day(TODAY)}.</p>
        </div>
        <nav aria-label="Quick actions" className="flex flex-wrap gap-3">
          <a href="#review" className="btn-3d rounded-lg px-4 py-2 text-sm font-semibold">Review payments</a>
          <a href="#repairs" className="slab rounded-lg px-4 py-2 text-sm font-semibold">See repairs</a>
        </nav>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-5 xl:grid-cols-4">
        {stats.map(([icon, title, value, note]) => (
          <li key={title} className="group slab rounded-2xl p-5">
            <IconTile name={icon} size={46} />
            <p className="mt-4 font-display text-4xl font-bold tabular-nums">{value}</p>
            <p className="text-sm font-semibold">{title}</p>
            <p className="text-xs text-muted">{note}</p>
          </li>
        ))}
      </ul>

      <div className="mt-8 grid items-start gap-7 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-7">
          <Panel title="Rent cover">
            <RentCover db={db} rows={active.map((tenancy) => ({ tenancy, label: label(tenancy.id) }))} />
          </Panel>

          <Panel id="review" title="Waiting for you">
            {toReview.length === 0 && <p className="text-muted">Nothing needs your response. New tenant entries will appear here.</p>}
            <ul className="space-y-4">
              {toReview.map((payment) => (
                <ReviewCard key={payment.id} db={db} me={ME} payment={payment} label={label(payment.tenancyId)} />
              ))}
              {disputed.map((payment) => (
                <li key={payment.id} className="well rounded-2xl p-4">
                  <p className="text-sm font-bold text-danger">Disputed</p>
                  <p className="text-sm font-semibold">{label(payment.tenancyId)}</p>
                  <p className="text-sm text-muted">“{db.responses.filter((r) => r.paymentId === payment.id).at(-1)?.note}”</p>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Recent activity">
            <ol className="space-y-4 border-l-2 border-line pl-5">
              {activityFor(db, ME).slice(0, 6).map((entry) => (
                <li key={entry.id} className="relative">
                  <span aria-hidden className="absolute -left-[1.72rem] top-1 size-3 rounded-full bg-primary shadow-[0_3px_0_var(--edge-primary)]" />
                  <p className="text-sm font-semibold">{entry.personId ? `${name(entry.personId)} ${entry.text}` : entry.text}</p>
                  <p className="text-xs text-muted">{day(entry.at)}, {label(entry.tenancyId)}</p>
                </li>
              ))}
            </ol>
          </Panel>
        </div>

        <div className="space-y-7">
          <Panel title="Rent cover runs out">
            <ul className="divide-y divide-line">
              {due.map(({ tenancy, from }) => (
                <li key={tenancy.id} className="py-3">
                  <p className={`text-sm font-bold ${from! <= TODAY ? "text-danger" : ""}`}>
                    {from! <= TODAY ? "Not covered since " : "Covered until "}
                    {day(from! <= TODAY ? from! : new Date(Date.parse(from!) - 86400000).toISOString())}
                  </p>
                  <p className="text-xs text-muted">{label(tenancy.id)}</p>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel id="repairs" title="Open repairs">
            <ul className="space-y-3">
              {repairs.map((repair) => (
                <li key={repair.id} className="well rounded-xl p-3">
                  <p className="text-sm font-semibold">{repair.title}</p>
                  <p className="text-xs text-muted">{repair.status}, {repair.priority.toLowerCase()} priority</p>
                  <p className="text-xs text-muted">{label(repair.tenancyId)}</p>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Inspections">
            <ul className="divide-y divide-line">
              {inspections.map((inspection) => (
                <li key={inspection.id} className="py-3">
                  <p className="text-sm font-semibold">{inspection.type}, {inspection.date > TODAY ? "scheduled for " : ""}{day(inspection.date)}</p>
                  <p className="text-xs text-muted">{label(inspection.tenancyId)}</p>
                </li>
              ))}
            </ul>
          </Panel>

          <button type="button" onClick={resetData} className="slab rounded-lg px-4 py-2 text-sm font-semibold">
            Reset demo data
          </button>
        </div>
      </div>
    </>
  );
}
