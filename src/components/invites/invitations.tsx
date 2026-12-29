"use client";

import Link from "next/link";
import { useState } from "react";
import { BlockPicker } from "@/components/ui/block-picker";
import { save, useDatabase } from "@/lib/data/store";
import { day } from "@/lib/domain/format";
import { cancelInvitation, createTenancy, endTenancy, invitationStatus, sendInvitation, tenanciesFor } from "@/lib/domain/rules";
import type { Database } from "@/lib/domain/types";

export function Invitations({ role }: { role: "landlord" | "manager" }) {
  const db = useDatabase();
  const [who, setWho] = useState("Ama Owusu");
  const me = role === "manager" ? "yaw" : who === "Ama Owusu" ? "ama" : "nana";
  const [contacts, setContacts] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const small = "slab rounded-lg px-3 py-2 text-sm font-semibold";

  function attempt(action: () => Database, done: string) {
    try {
      save(action());
      setMessage(done);
    } catch (error) {
      setMessage((error as Error).message);
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-display text-3xl font-bold">Tenant invitations</h1>
      <p className="mt-2 text-sm text-muted">Simulated: no email or SMS is sent. Create the tenancy first, then invite. <Link href="/landlord/tenancies/new" className="text-primary underline">New tenancy (Ama)</Link></p>
      {role === "landlord" && <div className="mt-4"><BlockPicker label="Demo landlord" value={who} options={["Ama Owusu", "Nana Ofori"]} onChange={setWho} /></div>}
      {who === "Nana Ofori" && role === "landlord" && (
        <button type="button" className={`${small} mt-3`} onClick={() => attempt(() => createTenancy(db, "nana", { unitId: "k1", tenantName: "Kofi Boateng", start: "2027-01-01", end: "2027-12-31", monthlyRent: 70000, advanceMonths: 6 }).db, "Sample tenancy created for Chamber and hall 1. Send the invitation below.")}>
          Create a sample tenancy for Kofi
        </button>
      )}
      {(db.connections ?? []).filter((c) => c.to === db.people.find((p) => p.id === me)?.contact).map((c) => {
        const tenant = db.people.find((p) => p.id === c.tenantId)!;
        return <p key={c.tenantId} className="well mt-3 rounded-xl p-3 text-sm"><strong>{tenant.name}</strong> ({tenant.contact}) asks to be connected: {c.note}. Create their tenancy, then invite that contact.</p>;
      })}
      <p role="status" className="mt-3 text-sm font-semibold">{message}</p>
      <ul className="mt-3 space-y-4">
        {tenanciesFor(db, me).map((t) => {
          const invite = db.invitations?.filter((i) => i.tenancyId === t.id).at(-1);
          const status = invite ? invitationStatus(invite) : t.invite === "Accepted" ? "Accepted" : "Draft";
          const contact = contacts[t.id] ?? invite?.contact ?? "";
          return (
            <li key={t.id} className="slab rounded-2xl p-5">
              <p className="font-semibold">{db.people.find((p) => p.id === t.tenantId)?.name}, {db.units.find((u) => u.id === t.unitId)?.name}</p>
              <p className="text-sm text-muted">{day(t.start)} to {day(t.end)}. Invitation: <strong>{status}</strong>{t.ended && ". Tenancy ended"}</p>
              {!t.ended && t.invite !== "Accepted" && (
                <div className="mt-3">
                  <label className="block text-sm font-semibold">Email or phone<input className="field" value={contact} onChange={(e) => setContacts({ ...contacts, [t.id]: e.target.value })} /></label>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <button type="button" className="btn-3d rounded-lg px-3 py-2 text-sm font-semibold" onClick={() => attempt(() => sendInvitation(db, me, t.id, contact), "Invitation created. Open it below to act as the tenant.")}>{invite ? "Resend" : "Send invitation"}</button>
                    {status === "Sent" && <button type="button" className={small} onClick={() => attempt(() => cancelInvitation(db, me, invite!.code), "Cancelled.")}>Cancel</button>}
                    {status === "Sent" && <Link className={small} href={`/invite?code=${invite!.code}`}>Open as tenant</Link>}
                  </div>
                </div>
              )}
              {!t.ended && <button type="button" className="mt-3 text-sm font-semibold text-muted underline" onClick={(e) => { const button = e.currentTarget; if (button.dataset.sure) attempt(() => endTenancy(db, me, t.id, "2026-12-26"), "Tenancy ended. All records are kept."); else { button.dataset.sure = "1"; button.textContent = "Press again to end this tenancy"; } }}>Record move-out</button>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
