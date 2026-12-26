"use client";

import { useState } from "react";
import { IconTile, type IconName } from "@/components/icons";

type Status = "awaiting" | "acknowledged" | "disputed";
type Entry = { icon: IconName; title: string; detail: string };

const history: Entry[] = [
  { icon: "payment", title: "Payment recorded by Kofi (tenant)", detail: "12 Dec 2026, 9:14 am" },
  { icon: "evidence", title: "Mobile Money receipt attached", detail: "12 Dec 2026, 9:16 am" },
];

const stamps = {
  awaiting: { text: "Awaiting acknowledgement", colour: "text-warn" },
  acknowledged: { text: "Acknowledged", colour: "text-primary" },
  disputed: { text: "Disputed", colour: "text-danger" },
};

export function RecordDemo() {
  const [status, setStatus] = useState<Status>("awaiting");
  const [flagging, setFlagging] = useState(false);
  const [reason, setReason] = useState("");

  function reset() {
    setStatus("awaiting");
    setFlagging(false);
    setReason("");
  }

  // Responses are added to the history. Earlier entries are never changed.
  const entries: Entry[] = [...history];
  if (status === "acknowledged")
    entries.push({ icon: "acknowledged", title: "Acknowledged by Ama (landlord)", detail: "Just now" });
  if (status === "disputed")
    entries.push({ icon: "disputed", title: "Disputed by Ama (landlord)", detail: `“${reason.trim()}”, just now` });

  return (
    <div className="relative">
      <div aria-hidden className="slab absolute inset-0 rotate-3 rounded-3xl" />
      <div aria-hidden className="slab absolute inset-0 rotate-[1.5deg] rounded-3xl" />

      <article className="slab relative rounded-3xl p-5 sm:p-7">
        <p className="text-sm text-muted">Try it: you are Ama, the landlord. Sample data.</p>
        <p className="mt-4 text-sm font-medium">Rent payment, East Legon, Unit B2</p>
        <p className="mt-1 font-display text-4xl font-bold tabular-nums">GH₵ 7,200.00</p>
        <p className="mt-1 text-sm text-muted">Mobile Money, covers January to June 2027</p>

        <p aria-live="polite" className="mt-4 h-10">
          <span
            key={status}
            className={`stamp inline-block rounded-lg border-2 border-current px-3 py-1 text-sm font-bold ${stamps[status].colour}`}
          >
            {stamps[status].text}
          </span>
        </p>

        <ol className="well mt-3 space-y-4 rounded-2xl p-4">
          {entries.map((entry) => (
            <li key={entry.title} className="rise flex items-start gap-3">
              <IconTile name={entry.icon} size={34} />
              <div className="min-w-0">
                <p className="text-sm font-semibold">{entry.title}</p>
                <p className="break-words text-sm text-muted">{entry.detail}</p>
              </div>
            </li>
          ))}
        </ol>

        {status !== "awaiting" ? (
          <button type="button" onClick={reset} className="slab mt-6 rounded-lg px-4 py-2.5 text-sm font-semibold">
            Reset the example
          </button>
        ) : flagging ? (
          <form
            className="mt-5"
            onSubmit={(event) => {
              event.preventDefault();
              if (reason.trim()) setStatus("disputed");
            }}
          >
            <label htmlFor="reason" className="text-sm font-semibold">
              What looks wrong?
            </label>
            <input
              id="reason"
              autoFocus
              required
              pattern=".*\S.*"
              maxLength={90}
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              placeholder="For example: I received GH₵ 6,000"
              className="well mt-2 w-full rounded-lg border border-line px-3 py-2.5 text-base"
            />
            <div className="mt-4 flex gap-3">
              <button type="submit" className="btn-3d rounded-lg px-4 py-2.5 text-sm font-semibold">
                Submit dispute
              </button>
              <button type="button" onClick={reset} className="px-3 text-sm font-semibold text-muted">
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={() => setStatus("acknowledged")} className="btn-3d rounded-lg px-4 py-2.5 text-sm font-semibold">
              Acknowledge
            </button>
            <button type="button" onClick={() => setFlagging(true)} className="slab rounded-lg px-4 py-2.5 text-sm font-semibold">
              Dispute
            </button>
          </div>
        )}
        <p className="mt-5 text-xs text-muted">
          Acknowledging is not a legal signature, and RentSafe does not verify payments with Mobile Money networks.
        </p>
      </article>
    </div>
  );
}
