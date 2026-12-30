"use client";

import { useState } from "react";
import { createStore } from "@/components/hostels/store";
import { useAllHomes } from "./store";

type Interest = { id: string; homeId: string; kind: "Enquiry" | "Viewing request"; message: string; status: "Sent" | "Replied" | "Viewing agreed" | "Declined" };
const store = createStore<Interest[]>("rs-home-interest", []);

export function InterestForm({ homeId }: { homeId: string }) {
  const list = store.use();
  const [message, setMessage] = useState("");
  const [result, setResult] = useState("");
  function send(kind: Interest["kind"]) {
    if (!message.trim()) return setResult(kind === "Enquiry" ? "Write your question first." : "Say when you would like to view.");
    store.save([...list, { id: `INT-${list.length + 1}`, homeId, kind, message: message.trim(), status: "Sent" }]);
    setMessage("");
    setResult(`${kind} saved in this demo. Nothing was sent. It is not a reservation or a tenancy.`);
  }
  return (
    <section className="well mt-6 rounded-2xl p-5">
      <label className="block text-sm font-semibold">Your question or preferred viewing time<textarea rows={3} maxLength={500} value={message} onChange={(e) => setMessage(e.target.value)} className="field" /></label>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => send("Enquiry")} className="btn-3d rounded-lg px-4 py-2 text-sm font-semibold">Send enquiry</button>
        <button type="button" onClick={() => send("Viewing request")} className="slab rounded-lg px-4 py-2 text-sm font-semibold">Request a viewing</button>
      </div>
      <p role="status" className="mt-3 text-sm font-semibold">{result}</p>
    </section>
  );
}

export function InterestInbox({ by = "Ama Owusu" }: { by?: string }) {
  const homes = useAllHomes();
  const list = store.use().filter((i) => homes.find((h) => h.id === i.homeId)?.by === by);
  const answer = (id: string, status: Interest["status"]) => store.save(store.read().map((i) => (i.id === id ? { ...i, status } : i)));
  if (!list.length) return <p className="mt-6 text-muted">No enquiries yet. Send one from a listing on Find a Home.</p>;
  return (
    <ul className="mt-6 space-y-4">
      {list.map((i) => (
        <li key={i.id} className="slab rounded-2xl p-5">
          <p className="font-semibold">{i.kind}: {homes.find((h) => h.id === i.homeId)?.title}</p>
          <p className="text-sm">{i.message}</p>
          <p className="mt-1 text-sm font-bold">{i.status}</p>
          {i.status === "Sent" && (
            <div className="mt-3 flex gap-3">
              <button type="button" onClick={() => answer(i.id, i.kind === "Enquiry" ? "Replied" : "Viewing agreed")} className="btn-3d rounded-lg px-4 py-2 text-sm font-semibold">{i.kind === "Enquiry" ? "Mark replied" : "Agree viewing"}</button>
              <button type="button" onClick={() => answer(i.id, "Declined")} className="slab rounded-lg px-4 py-2 text-sm font-semibold">Decline</button>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
