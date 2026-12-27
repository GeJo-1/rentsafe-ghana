"use client";

import { useRef, useState } from "react";
import { IconTile } from "@/components/icons";
import { Select } from "@/components/ui/select";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { resetData, save, useDatabase } from "@/lib/data/store";
import { day } from "@/lib/domain/format";
import { noticesFor, sendMessage, tenanciesFor } from "@/lib/domain/rules";
import type { Database } from "@/lib/domain/types";

const tenancyLabel = (db: Database, id: string) => {
  const tenancy = db.tenancies.find((t) => t.id === id)!;
  return `${db.people.find((p) => p.id === tenancy.tenantId)!.name}, ${db.units.find((u) => u.id === tenancy.unitId)!.name}`;
};

export function Notifications({ me }: { me: string }) {
  const db = useDatabase();
  const notices = noticesFor(db, me);
  const seen = db.seen?.[me] ?? "";
  const unread = notices.filter((n) => n.at > seen).length;

  return (
    <div className="mx-auto max-w-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-bold">Notifications</h1>
        <button type="button" disabled={!unread} onClick={() => save({ ...db, seen: { ...db.seen, [me]: notices[0].at } })} className="slab rounded-lg px-4 py-2 text-sm font-semibold disabled:opacity-50">
          Mark all read
        </button>
      </div>
      <p className="mt-1 text-sm text-muted">{unread} unread</p>
      <ul className="mt-6 space-y-4">
        {notices.map((n) => (
          <li key={n.id} className="slab flex items-center gap-4 rounded-2xl p-4">
            <IconTile name={n.kind === "Payments" ? "payment" : n.kind === "Repairs" ? "maintenance" : "message"} size={40} />
            <div className="flex-1">
              <p className={`text-sm ${n.at > seen ? "font-bold" : ""}`}>{n.text}</p>
              <p className="text-xs text-muted">{day(n.at)}, {tenancyLabel(db, n.tenancyId)}</p>
            </div>
            {n.at > seen && <span role="img" aria-label="Unread" className="size-3 rounded-full bg-primary shadow-[0_3px_0_var(--edge-primary)]" />}
          </li>
        ))}
        {notices.length === 0 && <li className="text-muted">Nothing new.</li>}
      </ul>
    </div>
  );
}

export function Messages({ me }: { me: string }) {
  const db = useDatabase();
  const tenancies = tenanciesFor(db, me);
  const [chosen, setChosen] = useState("");
  const [text, setText] = useState("");
  const tenancy = tenancies.find((t) => tenancyLabel(db, t.id) === chosen) ?? tenancies[0];
  if (!tenancy) return <p>No tenancies yet.</p>;
  const thread = (db.messages ?? []).filter((m) => m.tenancyId === tenancy.id);

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <h1 className="font-display text-3xl font-bold">Messages</h1>
      <Select label="Conversation" value={tenancyLabel(db, tenancy.id)} options={tenancies.map((t) => ({ value: tenancyLabel(db, t.id), icon: "message" as const }))} onChange={setChosen} />
      <ol aria-live="polite" className="well min-h-48 space-y-3 rounded-3xl p-4">
        {thread.map((m) => (
          <li key={m.id} className={`rise max-w-[85%] break-words rounded-2xl px-4 py-3 text-sm ${m.by === me ? "btn-3d ml-auto rounded-br-none" : "slab rounded-bl-none"}`}>
            <p className="text-xs font-bold">{db.people.find((p) => p.id === m.by)?.name}, {day(m.at)}</p>
            {m.text}
          </li>
        ))}
        {thread.length === 0 && <li className="text-sm text-muted">No messages yet. Messages cannot be edited or deleted once sent.</li>}
      </ol>
      <form
        className="flex items-end gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          if (!text.trim()) return;
          save(sendMessage(db, me, tenancy.id, text));
          setText("");
        }}
      >
        <input aria-label="Message" placeholder="Write a message" maxLength={500} value={text} onChange={(e) => setText(e.target.value)} className="field" />
        <button className="btn-3d rounded-lg px-5 py-3 text-sm font-semibold">Send</button>
      </form>
    </div>
  );
}

export function Settings({ me }: { me: string }) {
  const db = useDatabase();
  const confirm = useRef<HTMLDialogElement>(null);
  const muted = db.muted?.[me] ?? [];

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <h1 className="font-display text-3xl font-bold">Settings</h1>
      <section className="slab rounded-3xl p-5">
        <h2 className="mb-3 font-display text-xl font-semibold">Appearance</h2>
        <ThemeToggle />
      </section>
      <section className="slab rounded-3xl p-5">
        <h2 className="font-display text-xl font-semibold">Notifications</h2>
        {["Payments", "Repairs", "Messages"].map((kind) => {
          const on = !muted.includes(kind);
          return (
            <div key={kind} className="mt-4 flex items-center justify-between text-sm font-semibold">
              {kind}
              <button type="button" role="switch" aria-checked={on} aria-label={`${kind} notifications`} onClick={() => save({ ...db, muted: { ...db.muted, [me]: on ? [...muted, kind] : muted.filter((k) => k !== kind) } })} className={`h-8 w-14 rounded-full p-1 transition ${on ? "bg-primary" : "well"}`}>
                <span className={`slab block size-6 rounded-full transition-transform ${on ? "translate-x-6" : ""}`} />
              </button>
            </div>
          );
        })}
      </section>
      <button type="button" onClick={() => confirm.current?.showModal()} className="slab rounded-lg px-4 py-2 text-sm font-semibold text-danger">
        Reset demo data
      </button>
      <dialog ref={confirm} aria-label="Reset demo data" className="m-auto w-[min(24rem,92vw)] rounded-3xl border border-line bg-surface p-6 text-ink backdrop:bg-black/60">
        <p className="font-display text-xl font-semibold">Reset all demo data?</p>
        <p className="mt-2 text-sm text-muted">Everything added in this browser will be removed.</p>
        <div className="mt-5 flex gap-3">
          <button type="button" onClick={() => { resetData(); confirm.current?.close(); }} className="btn-3d rounded-lg px-4 py-2 text-sm font-semibold">Reset</button>
          <button type="button" autoFocus onClick={() => confirm.current?.close()} className="slab rounded-lg px-4 py-2 text-sm font-semibold">Cancel</button>
        </div>
      </dialog>
    </div>
  );
}
