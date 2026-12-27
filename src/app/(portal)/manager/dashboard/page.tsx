"use client";

import { ActivityList } from "@/components/dashboard/activity-list";
import { Panel } from "@/components/dashboard/panel";
import { RentCover } from "@/components/dashboard/rent-cover";
import { RepairList } from "@/components/dashboard/repair-list";
import { ReviewCard } from "@/components/dashboard/review-card";
import { IconTile, type IconName } from "@/components/icons";
import { resetData, useDatabase } from "@/lib/data/store";
import { day } from "@/lib/domain/format";
import { activityFor, canRespond, isActive, statusOf, tenanciesFor } from "@/lib/domain/rules";

const ME = "yaw";
const TODAY = "2026-12-26"; // the sample data is frozen at this date

export default function ManagerDashboard() {
  const db = useDatabase();
  const properties = db.properties.filter((p) => p.managerId === ME);
  const units = db.units.filter((u) => properties.some((p) => p.id === u.propertyId));
  const tenancies = tenanciesFor(db, ME);
  const active = tenancies.filter((t) => isActive(t, TODAY));
  const ids = new Set(tenancies.map((t) => t.id));
  const label = (tenancyId: string) => {
    const tenancy = db.tenancies.find((t) => t.id === tenancyId)!;
    const unit = db.units.find((u) => u.id === tenancy.unitId)!;
    return `${db.people.find((p) => p.id === tenancy.tenantId)!.name}, ${unit.name}`;
  };

  const payments = db.payments.filter((p) => ids.has(p.tenancyId));
  const count = (status: string) => payments.filter((p) => statusOf(db, p.id) === status).length;
  const toReview = payments.filter((p) => statusOf(db, p.id) === "Awaiting acknowledgement" && canRespond(db, ME, p));
  const repairs = db.maintenance.filter((m) => ids.has(m.tenancyId) && m.status !== "Closed");
  const inspections = db.inspections.filter((i) => ids.has(i.tenancyId) && i.date >= TODAY);
  const trail = activityFor(db, ME);

  const stats: [IconName, string, string][] = [
    ["property", "Properties", String(properties.length)],
    ["unit", "Units let", `${active.length} of ${units.length}`],
    ["acknowledged", "Payments agreed", `${count("Acknowledged")} of ${payments.length}`],
    ["maintenance", "Repair workload", String(repairs.length)],
  ];

  return (
    <>
      <h1 className="font-display text-3xl font-bold sm:text-4xl">Good to see you, Yaw</h1>
      <p className="mt-1 text-muted">Sample data as at {day(TODAY)}.</p>

      <ul className="mt-8 grid grid-cols-2 gap-5 xl:grid-cols-4">
        {stats.map(([icon, title, value]) => (
          <li key={title} className="group slab rounded-2xl p-5">
            <IconTile name={icon} size={46} />
            <p className="mt-4 font-display text-3xl font-bold tabular-nums">{value}</p>
            <p className="text-sm font-semibold">{title}</p>
          </li>
        ))}
      </ul>

      <div className="mt-8 grid items-start gap-7 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-7">
          <Panel title="Managed properties">
            {properties.map((property) => (
              <div key={property.id} className="mb-5 last:mb-0">
                <p className="text-sm font-semibold">{property.name}, {property.area}</p>
                <ul className="mt-2 flex flex-wrap gap-3">
                  {units.filter((u) => u.propertyId === property.id).map((unit) => {
                    const let_ = active.some((t) => t.unitId === unit.id);
                    return (
                      <li key={unit.id} className={`rounded-lg px-4 py-3 text-xs font-bold ${let_ ? "btn-3d" : "well text-muted"}`}>
                        {unit.name}
                        <span className="block font-medium">{let_ ? "Occupied" : "Vacant"}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </Panel>

          <Panel title="Rent cover">
            <RentCover db={db} rows={active.map((tenancy) => ({ tenancy, label: label(tenancy.id) }))} />
          </Panel>

          <Panel title="Waiting for you">
            {toReview.length === 0 && <p className="text-muted">No payments need a response.</p>}
            <ul className="space-y-4">
              {toReview.map((payment) => (
                <ReviewCard key={payment.id} db={db} me={ME} payment={payment} label={label(payment.tenancyId)} />
              ))}
            </ul>
          </Panel>
        </div>

        <div className="space-y-7">
          <Panel title="Repair workload">
            <RepairList db={db} me={ME} repairs={repairs} label={label} />
          </Panel>
          <Panel title="Inspection schedule">
            {inspections.length === 0 && <p className="text-muted">Nothing scheduled.</p>}
            {inspections.map((i) => (
              <p key={i.id} className="text-sm">
                <span className="font-semibold">{i.type}</span>, {day(i.date)}. {label(i.tenancyId)}
              </p>
            ))}
          </Panel>
          <Panel title="Your team’s activity">
            <ActivityList db={db} entries={trail.filter((a) => a.personId === ME).slice(0, 5)} label={label} />
          </Panel>
          <Panel title="Recent activity">
            <ActivityList db={db} entries={trail.slice(0, 5)} label={label} />
          </Panel>
          <button type="button" onClick={resetData} className="slab rounded-lg px-4 py-2 text-sm font-semibold">
            Reset demo data
          </button>
        </div>
      </div>
    </>
  );
}
