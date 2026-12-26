import { day } from "@/lib/domain/format";
import type { Activity } from "@/lib/domain/rules";
import type { Database } from "@/lib/domain/types";

export function ActivityList({ db, entries, label }: { db: Database; entries: Activity[]; label: (tenancyId: string) => string }) {
  return (
    <ol className="space-y-4 border-l-2 border-line pl-5">
      {entries.map((entry) => (
        <li key={entry.id} className="relative">
          <span aria-hidden className="absolute -left-[1.72rem] top-1 size-3 rounded-full bg-primary shadow-[0_3px_0_var(--edge-primary)]" />
          <p className="text-sm font-semibold">
            {entry.personId ? `${db.people.find((p) => p.id === entry.personId)?.name} ${entry.text}` : entry.text}
          </p>
          <p className="text-xs text-muted">
            {day(entry.at)}, {label(entry.tenancyId)}
          </p>
        </li>
      ))}
    </ol>
  );
}
