"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { hostels, type Hostel } from "@/lib/data/hostels";
import { createRequest, nextSteps, type Request, type Step } from "@/lib/domain/requests";

const KEY = "rs-requests";
const none: Request[] = [];
const listeners = new Set<() => void>();
let current: Request[] | null = null;

function read() {
  if (!current) {
    try {
      current = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    } catch {
      current = [];
    }
  }
  return current!;
}

function save(next: Request[]) {
  current = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((update) => update());
}

export function useRequests() {
  return useSyncExternalStore((update) => { listeners.add(update); return () => void listeners.delete(update); }, read, () => none);
}

export function RequestForm({ hostel }: { hostel: Hostel }) {
  const list = useRequests();
  const [message, setMessage] = useState("");
  const [result, setResult] = useState("");

  function send(kind: Request["kind"]) {
    try {
      save(createRequest(list, hostel, kind, message));
      setMessage("");
      setResult(`${kind} saved. Nothing was sent to anyone.`);
    } catch (error) {
      setResult((error as Error).message);
    }
  }

  return (
    <section className="well mt-8 rounded-2xl p-5">
      <h2 className="font-display text-xl font-semibold">Ask or request a room</h2>
      <p className="mt-1 text-sm text-muted">Simulated. A reservation request is not a booking, and no money is taken.</p>
      <label className="mt-3 block text-sm font-semibold">
        Your question or note
        <textarea rows={3} maxLength={500} value={message} onChange={(e) => setMessage(e.target.value)} className="field" />
      </label>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => send("Enquiry")} className="btn-3d rounded-lg px-4 py-2 text-sm font-semibold">Send enquiry</button>
        <button type="button" disabled={!hostel.spaces} onClick={() => send("Reservation")} className="slab rounded-lg px-4 py-2 text-sm font-semibold disabled:opacity-50">Request a reservation</button>
      </div>
      <p role="status" className="mt-3 text-sm font-semibold">{result}</p>
      <Link href="/student/requests" className="text-sm font-semibold text-primary underline">See my requests</Link>
    </section>
  );
}

const words: Record<Step, string> = { Replied: "Simulate a reply", Accepted: "Simulate acceptance", Declined: "Simulate refusal", Confirmed: "Confirm reservation", Withdrawn: "Withdraw" };

export function RequestList() {
  const list = useRequests();
  const move = (id: string, status: Step) => save(list.map((r) => (r.id === id ? { ...r, status } : r)));
  if (!list.length) return <p className="mt-6 text-muted">No requests yet. <Link href="/hostels" className="font-semibold text-primary underline">Find a hostel</Link></p>;

  return (
    <ul className="mt-6 space-y-5">
      {[...list].reverse().map((r) => {
        const steps = nextSteps(r);
        return (
          <li key={r.id} className="slab rounded-2xl p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-display text-lg font-bold">{hostels.find((h) => h.id === r.hostelId)?.name}</p>
                <p className="text-sm text-muted">{r.kind}, {r.id}</p>
              </div>
              <span className="well rounded-full px-3 py-1 text-sm font-bold">{r.kind === "Reservation" && r.status === "Sent" ? "Requested" : r.status}</span>
            </div>
            {r.message && <p className="mt-2 text-sm">{r.message}</p>}
            <div className="mt-4 flex flex-wrap gap-3">
              {steps.student.map((s) => <button key={s} type="button" onClick={() => move(r.id, s)} className="btn-3d rounded-lg px-3 py-2 text-sm font-semibold">{words[s]}</button>)}
              {steps.operator.map((s) => <button key={s} type="button" onClick={() => move(r.id, s)} className="well rounded-lg border border-dashed border-line px-3 py-2 text-sm font-semibold">{words[s]}</button>)}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
