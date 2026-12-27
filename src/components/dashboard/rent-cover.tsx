import { day } from "@/lib/domain/format";
import { statusOf } from "@/lib/domain/rules";
import type { Database, Tenancy } from "@/lib/domain/types";

// Eighteen months around the demo date.
const months = Array.from({ length: 18 }, (_, i) => new Date(Date.UTC(2026, 6 + i, 1)));

const looks = {
  Acknowledged: "bg-primary shadow-[0_4px_0_var(--edge-primary)]",
  "Awaiting acknowledgement": "bg-warn shadow-[0_4px_0_var(--edge)]",
  Disputed: "bg-danger shadow-[0_4px_0_var(--edge)]",
  Corrected: "well",
  None: "well",
};

const legend = [
  ["Acknowledged", looks.Acknowledged],
  ["Awaiting", looks["Awaiting acknowledgement"]],
  ["Disputed", looks.Disputed],
  ["No record", looks.None],
];

export function RentCover({ db, rows }: { db: Database; rows: { tenancy: Tenancy; label: string }[] }) {
  return (
    <div>
      <div className="space-y-5">
        {rows.map(({ tenancy, label }) => (
          <div key={tenancy.id}>
            <p className="mb-2 text-sm font-semibold">{label}</p>
            <ol className="grid grid-cols-[repeat(18,minmax(0,1fr))] gap-0.5 sm:gap-1">
              {months.map((month) => {
                const date = month.toISOString().slice(0, 10);
                const payment = db.payments
                  .filter((p) => p.tenancyId === tenancy.id && p.from <= date && date <= p.to)
                  .filter((p) => statusOf(db, p.id) !== "Corrected")
                  .at(-1);
                const status = payment ? statusOf(db, payment.id) : "None";
                const title = `${day(date).slice(2)}: ${status === "None" ? "No record" : status}`;
                return (
                  <li key={date} tabIndex={0} aria-label={title} className={`group/block relative h-7 rounded transition hover:-translate-y-1 ${looks[status]}`}>
                    <span aria-hidden className="slab pointer-events-none absolute bottom-full left-1/2 z-10 mb-3 hidden -translate-x-1/2 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold text-ink group-hover/block:block group-focus/block:block">
                      {title}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>
      <div aria-hidden className="mt-3 flex justify-between text-xs text-muted">
        <span>Jul 2026</span>
        <span>Apr 2027</span>
        <span>Dec 2027</span>
      </div>
      <ul className="mt-4 flex flex-wrap gap-4 text-xs text-muted">
        {legend.map(([name, look]) => (
          <li key={name} className="flex items-center gap-2">
            <span className={`size-3 rounded-sm ${look}`} />
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
