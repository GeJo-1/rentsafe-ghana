"use client";

import { requestStore, takeSpace, useHostels } from "@/components/hostels/store";
import { History, Pay } from "./pay";

export function StudentPayments() {
  const requests = requestStore.use();
  const hostels = useHostels();
  const due = requests.filter((r) => r.kind === "Reservation" && r.status === "Accepted");

  function confirm(id: string) {
    const list = requestStore.read();
    const request = list.find((r) => r.id === id);
    const hostel = hostels.find((h) => h.id === request?.hostelId);
    if (request?.status !== "Accepted" || !hostel || !takeSpace(hostel, request.room)) return;
    requestStore.save(list.map((r) => (r.id === id ? { ...r, status: "Confirmed" } : r)));
  }

  return (
    <>
      {due.length === 0 && <p className="mt-6 text-muted">Nothing to pay. A reservation appears here after the operator accepts it.</p>}
      {due.map((r) => {
        const hostel = hostels.find((h) => h.id === r.hostelId)!;
        const price = hostel.rooms?.find((x) => x.type === r.room)?.price ?? hostel.price;
        return (
          <section key={r.id} className="slab mt-6 rounded-3xl p-5">
            <h2 className="font-display text-xl font-bold">{hostel.name}</h2>
            <Pay id={`room|${r.id}`} payer="Demo student" recipient={hostel.name} purpose={`${r.room ?? hostel.room}, one academic year`} amount={price * 100} onSuccess={() => confirm(r.id)} />
          </section>
        );
      })}
      <History mine={(t) => t.payer === "Demo student"} onSettled={(t) => confirm(t.key.split("|")[1])} />
    </>
  );
}
