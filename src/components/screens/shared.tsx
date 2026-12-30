"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ActivityList } from "@/components/dashboard/activity-list";
import { Panel } from "@/components/dashboard/panel";
import { RepairList } from "@/components/dashboard/repair-list";
import { createStore } from "@/components/hostels/store";
import { BlockPicker } from "@/components/ui/block-picker";
import { useDatabase } from "@/lib/data/store";
import { cedis, day } from "@/lib/domain/format";
import { activityFor, isActive, paidUpTo, REPAIR_STAGES, statusOf, tenanciesFor } from "@/lib/domain/rules";

const TODAY = "2026-12-26";

function useWorld(me: string) {
  const db = useDatabase();
  const properties = db.properties.filter((p) => p.ownerId === me || p.managerId === me);
  const units = db.units.filter((u) => properties.some((p) => p.id === u.propertyId));
  const tenancies = tenanciesFor(db, me);
  const person = (id: string) => db.people.find((p) => p.id === id);
  const label = (id: string) => {
    const t = db.tenancies.find((x) => x.id === id)!;
    return `${person(t.tenantId)!.name}, ${db.units.find((u) => u.id === t.unitId)!.name}`;
  };
  return { db, properties, units, tenancies, person, label };
}

function Screen({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <h1 className="font-display text-3xl font-bold">{title}</h1>
      {children}
    </div>
  );
}

export function Units({ me }: { me: string }) {
  const { properties, units, tenancies, person } = useWorld(me);
  const [show, setShow] = useState("All");
  const rows = units.map((u) => ({ u, t: tenancies.find((t) => t.unitId === u.id && !t.ended && isActive(t, TODAY)) })).filter((r) => show === "All" || (show === "Occupied") === !!r.t);
  return (
    <Screen title="Units">
      <BlockPicker label="Show" value={show} options={["All", "Occupied", "Vacant"]} onChange={setShow} />
      <ul className="grid gap-4 sm:grid-cols-2">
        {rows.map(({ u, t }) => (
          <li key={u.id} className="slab rounded-2xl p-4">
            <p className="font-display text-lg font-bold">{u.name}</p>
            <p className="text-sm text-muted">{properties.find((p) => p.id === u.propertyId)!.name}</p>
            <p className={`mt-2 text-sm font-semibold ${t ? "text-primary" : "text-warn"}`}>{t ? `${person(t.tenantId)!.name}, ${cedis(t.monthlyRent)} a month` : "Vacant"}</p>
          </li>
        ))}
      </ul>
      {!rows.length && <p className="text-muted">No units match.</p>}
    </Screen>
  );
}

export function Tenants({ me }: { me: string }) {
  const { db, tenancies, person, label } = useWorld(me);
  return (
    <Screen title="Tenants">
      <ul className="space-y-4">
        {tenancies.map((t) => {
          const paid = paidUpTo(db, t);
          return (
            <li key={t.id} className="slab rounded-2xl p-4 text-sm">
              <p className="font-display text-lg font-bold">{label(t.id)}</p>
              <p className="text-muted">{person(t.tenantId)!.contact ?? "No contact saved"}. {t.ended ? "Previous" : "Current"}: {day(t.start)} to {day(t.end)}</p>
              <p>Recorded up to {paid ? day(paid) : "nothing yet"}</p>
              {me === "ama" && <Link href={`/landlord/tenancies/${t.id}`} className="font-semibold text-primary underline">Open record</Link>}
            </li>
          );
        })}
      </ul>
    </Screen>
  );
}

export function Maintenance({ me }: { me: string }) {
  const { db, tenancies, label } = useWorld(me);
  const [show, setShow] = useState("Open");
  const repairs = db.maintenance.filter((m) => tenancies.some((t) => t.id === m.tenancyId) && (show === "All" || (show === "Open") === (m.status !== "Closed")));
  return (
    <Screen title="Maintenance">
      <BlockPicker label="Show" value={show} options={["Open", "Closed", "All"]} onChange={setShow} />
      <RepairList db={db} me={me} repairs={repairs} label={label} />
    </Screen>
  );
}

export function Activity({ me }: { me: string }) {
  const { db, label } = useWorld(me);
  return (
    <Screen title="Activity">
      <Panel title="Everything on your tenancies">
        <ActivityList db={db} entries={activityFor(db, me)} label={label} />
      </Panel>
    </Screen>
  );
}

export function Reports({ me }: { me: string }) {
  const { db, units, tenancies } = useWorld(me);
  const ids = new Set(tenancies.map((t) => t.id));
  const payments = db.payments.filter((p) => ids.has(p.tenancyId));
  const occupied = tenancies.filter((t) => !t.ended && isActive(t, TODAY)).length;
  const groups: [string, [string, number][]][] = [
    ["Occupancy", [["Occupied", occupied], ["Vacant", units.length - occupied]]],
    ["Payment records", ["Acknowledged", "Awaiting acknowledgement", "Disputed", "Corrected"].map((s) => [s, payments.filter((p) => statusOf(db, p.id) === s).length])],
    ["Repairs", REPAIR_STAGES.map((s) => [s, db.maintenance.filter((m) => ids.has(m.tenancyId) && m.status === s).length])],
  ];
  function download() {
    const csv = [["Report", "Item", "Count"], ...groups.flatMap(([g, rows]) => rows.map(([item, n]) => [g, item, String(n)]))].map((r) => r.join(",")).join("\r\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    link.download = "rentsafe-report.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  }
  return (
    <Screen title="Reports">
      {groups.map(([title, rows]) => {
        const most = Math.max(1, ...rows.map(([, n]) => n));
        return (
          <Panel key={title} title={title}>
            {rows.map(([item, n]) => (
              <div key={item} className="mb-3 text-sm">
                <p className="flex justify-between gap-3"><span>{item}</span><strong>{n}</strong></p>
                <div aria-hidden className="well h-3 rounded"><div className="h-3 rounded bg-primary shadow-[0_3px_0_var(--edge-primary)]" style={{ width: `${(n / most) * 100}%` }} /></div>
              </div>
            ))}
          </Panel>
        );
      })}
      <button type="button" onClick={download} className="btn-3d rounded-lg px-4 py-2 text-sm font-semibold">Export CSV</button>
    </Screen>
  );
}

type Member = { owner: string; name: string; role: string };
const team = createStore<Member[]>("rs-team", []);
const roles = ["Supervisor", "Operations", "Viewer"];

export function Team({ me }: { me: string }) {
  const all = team.use();
  const [name, setName] = useState("");
  const [role, setRole] = useState("Operations");
  return (
    <Screen title="Team">
      <p className="text-sm text-muted">Simulated staff list. Nobody is invited and no access is granted.</p>
      <ul className="space-y-3">
        {all.filter((m) => m.owner === me).map((m) => (
          <li key={m.name} className="slab flex justify-between gap-3 rounded-2xl p-4 text-sm">
            <span><strong>{m.name}</strong>, {m.role}</span>
            <button type="button" className="font-semibold text-danger underline" onClick={() => team.save(all.filter((x) => x !== m))}>Remove</button>
          </li>
        ))}
      </ul>
      <form className="slab space-y-4 rounded-3xl p-5" onSubmit={(e) => { e.preventDefault(); if (!name.trim() || all.some((m) => m.owner === me && m.name === name.trim())) return; team.save([...all, { owner: me, name: name.trim(), role }]); setName(""); }}>
        <label className="block text-sm font-semibold">Name<input className="field" value={name} onChange={(e) => setName(e.target.value)} /></label>
        <BlockPicker label="Role" value={role} options={roles} onChange={setRole} />
        <button className="btn-3d rounded-lg px-4 py-2 text-sm font-semibold">Add team member</button>
      </form>
    </Screen>
  );
}

const abilities = ["View records", "Update repairs", "Respond to payments", "Edit tenancies", "Manage staff"];
const access = createStore<Record<string, string[]>>("rs-access", { Supervisor: abilities.slice(0, 4), Operations: abilities.slice(0, 2), Viewer: abilities.slice(0, 1) });

export function Permissions() {
  const value = access.use();
  return (
    <Screen title="Permissions">
      <p className="rounded-xl border-2 border-warn p-3 text-sm font-semibold text-warn">A preview of role settings. The demo does not enforce them.</p>
      {roles.map((role) => (
        <Panel key={role} title={role}>
          <div className="flex flex-wrap gap-2">
            {abilities.map((a) => {
              const on = value[role].includes(a);
              return <button key={a} type="button" aria-pressed={on} onClick={() => access.save({ ...value, [role]: on ? value[role].filter((x) => x !== a) : [...value[role], a] })} className={`rounded-lg px-3 py-2 text-sm font-semibold ${on ? "btn-3d" : "well text-muted"}`}>{a}</button>;
            })}
          </div>
        </Panel>
      ))}
    </Screen>
  );
}
