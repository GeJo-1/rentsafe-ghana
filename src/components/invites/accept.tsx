"use client";

import { tenantSession } from "@/components/tenant/session";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { save, useDatabase } from "@/lib/data/store";
import { cedis, day } from "@/lib/domain/format";
import { answerInvitation, invitationStatus } from "@/lib/domain/rules";

export function Accept() {
  const db = useDatabase();
  const code = useSearchParams().get("code");
  const [contact, setContact] = useState("");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const invite = db.invitations?.find((i) => i.code === code);
  if (!invite) return <p>This invitation was not found in this browser.</p>;

  const status = invitationStatus(invite);
  const tenancy = db.tenancies.find((t) => t.id === invite.tenancyId)!;
  const unit = db.units.find((u) => u.id === tenancy.unitId)!;
  const property = db.properties.find((p) => p.id === unit.propertyId)!;
  const facts = [["From", db.people.find((p) => p.id === invite.sentBy)!.name], ["Home", `${unit.name}, ${property.name}, ${property.area}`], ["Proposed term", `${day(tenancy.start)} to ${day(tenancy.end)}`], ["Rent", `${cedis(tenancy.monthlyRent)} a month`], ["Advance", `${tenancy.advanceMonths} months`], ["Status", status], ["Expires", day(invite.expires)]];

  function answer(choice: "Accepted" | "Declined") {
    if (pin !== "246810") return setError("Enter the demo code shown above.");
    try {
      save(answerInvitation(db, invite!.code, contact, choice));
    } catch (problem) {
      setError((problem as Error).message);
    }
  }

  return (
    <>
      <dl className="well divide-y divide-line rounded-2xl px-4 text-sm">
        {facts.map(([term, value]) => <div key={term} className="flex justify-between gap-3 py-2"><dt className="text-muted">{term}</dt><dd className="text-right font-semibold">{value}</dd></div>)}
      </dl>
      {status === "Sent" && (
        <div className="mt-5 space-y-4">
          <p className="text-sm">Demo verification code: <strong>246810</strong>. A real service would send it privately.</p>
          <label className="block text-sm font-semibold">Your email or phone<input className="field" value={contact} onChange={(e) => setContact(e.target.value)} /></label>
          <label className="block text-sm font-semibold">Verification code<input inputMode="numeric" className="field" value={pin} onChange={(e) => setPin(e.target.value)} /></label>
          <p className="text-xs text-muted">Accepting connects you to this record. It does not sign an agreement or accept every term.</p>
          <p role="alert" className="text-sm font-semibold text-danger">{error}</p>
          <div className="flex gap-3">
            <button type="button" onClick={() => answer("Accepted")} className="btn-3d rounded-lg px-4 py-2 text-sm font-semibold">Accept invitation</button>
            <button type="button" onClick={() => answer("Declined")} className="slab rounded-lg px-4 py-2 text-sm font-semibold">Decline</button>
          </div>
        </div>
      )}
      {status === "Accepted" && (
        <p className="mt-5 text-sm font-semibold">
          Accepted. <Link href="/tenant/history" onClick={() => tenantSession.save(tenancy.tenantId)} className="text-primary underline">Open your Tenant Portal</Link>
        </p>
      )}
    </>
  );
}
