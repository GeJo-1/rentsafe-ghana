"use client";

import Link from "next/link";
import { useState } from "react";
import { IconTile } from "@/components/icons";
import { checkListing, nextSteps, type Step } from "@/lib/domain/requests";
import { NewListing, RoomEditor } from "./new-listing";
import { listingStore, requestStore, useHostels } from "./store";

const words: Partial<Record<Step, string>> = { Replied: "Send reply", Accepted: "Accept", Declined: "Decline" };

export function OperatorDashboard({ section }: { section: "overview" | "requests" | "listings" }) {
  const list = useHostels();
  const requests = requestStore.use();
  const changes = listingStore.use();
  const [replies, setReplies] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const waiting = requests.filter((r) => nextSteps(r).operator.length);

  function answer(id: string, status: Step) {
    const request = requests.find((r) => r.id === id)!;
    const reply = (replies[id] ?? "").trim();
    if (status === "Replied" && !reply) return setMessage("Write a reply first.");
    if (status === "Accepted" && !list.find((h) => h.id === request.hostelId)!.spaces) return setMessage("That hostel has no spaces left.");
    requestStore.save(requests.map((r) => (r.id === id ? { ...r, status, reply: reply || undefined } : r)));
    setMessage("Saved. Nothing was sent to anyone.");
  }

  return (
    <>
      <p role="status" className="mt-4 text-sm font-semibold">{message}</p>
      {section === "overview" && (
        <ul className="grid gap-5 sm:grid-cols-3">
          {([["message", "Waiting requests", waiting.length, "/operator/requests"], ["property", "Listings", list.length, "/operator/hostels"], ["unit", "Open spaces", list.reduce((n, h) => n + h.spaces, 0), "/operator/hostels"]] as const).map(([icon, label, value, href]) => (
            <li key={label}>
              <Link href={href} className="group slab block rounded-2xl p-5">
                <IconTile name={icon} size={46} />
                <span className="mt-3 block font-display text-4xl font-bold">{value}</span>
                <span className="text-sm font-semibold">{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {section === "requests" && (
      <section className="slab mt-4 rounded-3xl p-5">
        <h2 className="font-display text-xl font-semibold">Waiting for you ({waiting.length})</h2>
        {waiting.length === 0 && <p className="mt-2 text-sm text-muted">No open requests. Send one from a hostel page.</p>}
        <ul className="mt-3 space-y-4">
          {waiting.map((r) => (
            <li key={r.id} className="well rounded-2xl p-4">
              <p className="font-semibold">{r.kind} for {list.find((h) => h.id === r.hostelId)?.name}</p>
              {r.message && <p className="text-sm">{r.message}</p>}
              <label className="mt-3 block text-sm font-semibold">
                Reply
                <input maxLength={300} value={replies[r.id] ?? ""} onChange={(e) => setReplies({ ...replies, [r.id]: e.target.value })} className="field" />
              </label>
              <div className="mt-3 flex gap-3">
                {nextSteps(r).operator.map((s) => (
                  <button key={s} type="button" onClick={() => answer(r.id, s)} className={`rounded-lg px-4 py-2 text-sm font-semibold ${s === "Declined" ? "slab" : "btn-3d"}`}>{words[s]}</button>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>
      )}
      {section === "listings" && (
      <>

      <h2 className="mt-8 font-display text-2xl font-bold">Listings</h2>
      <ul className="mt-4 grid gap-6 sm:grid-cols-2">
        {list.map((h) => (
          <li key={h.id} className="slab rounded-2xl p-5">
            <div className="flex items-center gap-3">
              <IconTile name="property" size={40} />
              <p className="font-display text-lg font-bold">{h.name}</p>
            </div>
            {h.rooms ? <RoomEditor hostel={h} onDone={setMessage} /> : (
            <form
              className="mt-3 flex items-end gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                const read = (name: string) => (String(data.get(name)).trim() ? Number(data.get(name)) : NaN);
                try {
                  const next = checkListing({ price: read("price"), spaces: read("spaces") });
                  listingStore.save({ ...changes, [h.id]: { ...next, updated: new Date().toISOString().slice(0, 10) } });
                  setMessage(`${h.name} updated.`);
                } catch (error) {
                  setMessage((error as Error).message);
                }
              }}
            >
              <label className="flex-1 text-sm font-semibold">Price (GH₵)<input key={h.price} name="price" inputMode="numeric" defaultValue={h.price} className="field" /></label>
              <label className="w-20 text-sm font-semibold">Spaces<input key={h.spaces} name="spaces" inputMode="numeric" defaultValue={h.spaces} className="field" /></label>
              <button className="slab rounded-lg px-4 py-2.5 text-sm font-semibold">Save</button>
            </form>
            )}
          </li>
        ))}
      </ul>
      <NewListing />
      </>
      )}
    </>
  );
}
