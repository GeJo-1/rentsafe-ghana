"use client";

import { useState } from "react";
import { useTenantId } from "@/components/tenant/session";
import { save, useDatabase } from "@/lib/data/store";
import { changeContact, requestConnection } from "@/lib/domain/rules";
import type { Database } from "@/lib/domain/types";

export default function Profile() {
  const db = useDatabase();
  const me = useTenantId();
  const person = db.people.find((p) => p.id === me)!;
  const [contact, setContact] = useState("");
  const [code, setCode] = useState("");
  const [landlord, setLandlord] = useState("");
  const [note, setNote] = useState("");
  const [message, setMessage] = useState("");

  function attempt(action: () => Database, done: string) {
    try {
      save(action());
      setMessage(done);
    } catch (error) {
      setMessage((error as Error).message);
    }
  }

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <h1 className="font-display text-3xl font-bold">My account</h1>
      <p className="text-sm text-muted">{person.name}. Contact: {person.contact ?? "none saved"}. This account is yours, whoever your landlord is.</p>
      <p role="status" className="text-sm font-semibold">{message}</p>
      <form className="slab space-y-4 rounded-3xl p-5" onSubmit={(e) => { e.preventDefault(); if (code !== "246810") return setMessage("Enter the demo code."); attempt(() => changeContact(db, me, contact), "Contact updated."); }}>
        <h2 className="font-display text-xl font-semibold">Change email or phone</h2>
        <label className="block text-sm font-semibold">New contact<input className="field" value={contact} onChange={(e) => setContact(e.target.value)} /></label>
        <label className="block text-sm font-semibold">Demo code: 246810<input className="field" inputMode="numeric" value={code} onChange={(e) => setCode(e.target.value)} /></label>
        <button className="btn-3d rounded-lg px-4 py-2 text-sm font-semibold">Save contact</button>
        <p className="text-xs text-muted">Recovering an account after losing your contact needs identity checks, which this prototype does not have.</p>
      </form>
      <form className="slab space-y-4 rounded-3xl p-5" onSubmit={(e) => { e.preventDefault(); attempt(() => requestConnection(db, me, landlord, note), "Request saved. Nothing was sent. Your landlord decides whether to invite you."); }}>
        <h2 className="font-display text-xl font-semibold">Ask your landlord to connect you</h2>
        <label className="block text-sm font-semibold">Landlord’s email or phone<input className="field" value={landlord} onChange={(e) => setLandlord(e.target.value)} /></label>
        <label className="block text-sm font-semibold">Which home do you rent?<input className="field" maxLength={120} value={note} onChange={(e) => setNote(e.target.value)} /></label>
        <button className="btn-3d rounded-lg px-4 py-2 text-sm font-semibold">Send request</button>
      </form>
    </div>
  );
}
