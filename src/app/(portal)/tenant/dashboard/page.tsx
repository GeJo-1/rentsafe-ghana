"use client";

import { useTenantId } from "@/components/tenant/session";
import { ActivityList } from "@/components/dashboard/activity-list";
import { Panel } from "@/components/dashboard/panel";
import { PaymentForm } from "@/components/dashboard/payment-form";
import { RentCover } from "@/components/dashboard/rent-cover";
import { RepairForm } from "@/components/dashboard/repair-form";
import { ReviewCard } from "@/components/dashboard/review-card";
import { IconTile, type IconName } from "@/components/icons";
import { resetData, useDatabase } from "@/lib/data/store";
import { cedis, day } from "@/lib/domain/format";
import { activityFor, canRespond, historyFor, paidUpTo, statusOf, uncoveredFrom } from "@/lib/domain/rules";

const TODAY = "2026-12-26"; // the sample data is frozen at this date

const colours = { "Awaiting acknowledgement": "text-warn", Acknowledged: "text-primary", Disputed: "text-danger", Corrected: "text-muted" };

export default function TenantDashboard() {
  const db = useDatabase();
  const ME = useTenantId();
  const tenancy = historyFor(db, ME).current[0];
  if (!tenancy) return <p className="slab rounded-2xl p-6">You have no current tenancy. Past records are under My rental history. Under My account you can ask a landlord to connect you.</p>;
  const unit = db.units.find((u) => u.id === tenancy.unitId)!;
  const property = db.properties.find((p) => p.id === unit.propertyId)!;
  const label = () => `${unit.name}, ${property.name}`;

  const payments = db.payments.filter((p) => p.tenancyId === tenancy.id).sort((a, b) => b.from.localeCompare(a.from));
  const toReview = payments.filter((p) => statusOf(db, p.id) === "Awaiting acknowledgement" && canRespond(db, ME, p));
  const repairs = db.maintenance.filter((m) => m.tenancyId === tenancy.id).reverse();
  const open = repairs.filter((r) => r.status !== "Completed" && r.status !== "Closed");
  const inspections = db.inspections.filter((i) => i.tenancyId === tenancy.id);
  const recorded = paidUpTo(db, tenancy);
  const agreed = paidUpTo(db, tenancy, true);
  const due = uncoveredFrom(db, tenancy);
  const short = (date: string | null) => (date ? day(date) : "Nothing yet");

  const stats: [IconName, string, string, string][] = [
    ["payment", "Recorded up to", short(recorded), `Acknowledged: ${short(agreed)}`],
    ["agreement", "Next rent from", due ? day(due) : "Term covered", `${cedis(tenancy.monthlyRent)} a month`],
    ["maintenance", "Open repairs", String(open.length), `${repairs.length} in total`],
  ];

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold sm:text-4xl">Welcome home, {db.people.find((x) => x.id === ME)?.name.split(" ")[0]}</h1>
          <p className="mt-1 text-muted">
            {label()}, {property.area}. Sample data as at {day(TODAY)}.
          </p>
        </div>
        <nav aria-label="Quick actions" className="flex flex-wrap gap-3">
          <a href="#pay" className="btn-3d rounded-lg px-4 py-2 text-sm font-semibold">Submit payment</a>
          <a href="#repair" className="slab rounded-lg px-4 py-2 text-sm font-semibold">Report a repair</a>
        </nav>
      </div>

      <ul className="mt-8 grid gap-5 sm:grid-cols-3">
        {stats.map(([icon, title, value, note]) => (
          <li key={title} className="group slab rounded-2xl p-5">
            <IconTile name={icon} size={46} />
            <p className="mt-4 text-sm font-semibold text-muted">{title}</p>
            <p className="font-display text-2xl font-bold">{value}</p>
            <p className="text-xs text-muted">{note}</p>
          </li>
        ))}
      </ul>

      <div className="mt-8 grid items-start gap-7 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-7">
          {toReview.length > 0 && (
            <Panel title="Waiting for you">
              <ul className="space-y-4">
                {toReview.map((payment) => (
                  <ReviewCard key={payment.id} db={db} me={ME} payment={payment} label={label()} />
                ))}
              </ul>
            </Panel>
          )}

          <Panel title="Your rent cover">
            <RentCover db={db} rows={[{ tenancy, label: label() }]} />
          </Panel>

          <Panel title="Payment history">
            <ul className="divide-y divide-line">
              {payments.map((payment) => {
                const status = statusOf(db, payment.id);
                const response = db.responses.filter((r) => r.paymentId === payment.id).at(-1);
                return (
                  <li key={payment.id} className="flex flex-wrap items-start justify-between gap-2 py-3">
                    <div>
                      <p className="font-semibold tabular-nums">{cedis(payment.amount)}</p>
                      <p className="text-xs text-muted">{day(payment.from)} to {day(payment.to)}, {payment.method}</p>
                      {payment.evidence && <p className="text-xs text-muted">Evidence: {payment.evidence.name}</p>}
                      {response?.note && <p className="text-xs">“{response.note}”</p>}
                    </div>
                    <p className={`text-sm font-bold ${colours[status]}`}>{status}</p>
                  </li>
                );
              })}
            </ul>
          </Panel>

          <Panel id="pay" title="Submit a payment">
            <PaymentForm db={db} me={ME} tenancy={tenancy} />
          </Panel>
        </div>

        <div className="space-y-7">
          <Panel title="Your tenancy">
            <dl className="space-y-2 text-sm">
              {[["Status", "Active"], ["Term", `${day(tenancy.start)} to ${day(tenancy.end)}`], ["Rent", `${cedis(tenancy.monthlyRent)} a month`], ["Advance", `${tenancy.advanceMonths} months`]].map(([term, value]) => (
                <div key={term} className="flex justify-between gap-3">
                  <dt className="text-muted">{term}</dt>
                  <dd className="text-right font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </Panel>

          <Panel title="Your repairs">
            <ul className="space-y-3">
              {repairs.map((repair) => (
                <li key={repair.id} className="well rounded-xl p-3">
                  <p className="text-sm font-semibold">{repair.title}</p>
                  <p className="text-xs text-muted">{repair.status}, {repair.priority.toLowerCase()} priority</p>
                  {repair.updates?.at(-1)?.note && <p className="text-xs">“{repair.updates.at(-1)!.note}”</p>}
                </li>
              ))}
            </ul>
          </Panel>

          <Panel id="repair" title="Report a repair">
            <RepairForm db={db} me={ME} tenancyId={tenancy.id} />
          </Panel>

          <Panel title="Inspections">
            {inspections.map((inspection) => (
              <p key={inspection.id} className="text-sm">
                <span className="font-semibold">{inspection.type}</span>, {inspection.date > TODAY ? "scheduled for " : ""}{day(inspection.date)}
              </p>
            ))}
          </Panel>

          <Panel title="Recent activity">
            <ActivityList db={db} entries={activityFor(db, ME).slice(0, 5)} label={label} />
          </Panel>

          <button type="button" onClick={resetData} className="slab rounded-lg px-4 py-2 text-sm font-semibold">
            Reset demo data
          </button>
        </div>
      </div>
    </>
  );
}
