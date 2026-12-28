"use client";

import Link from "next/link";
import { IconTile, type IconName } from "@/components/icons";
import { hostels } from "@/lib/data/hostels";
import { useRequests } from "./requests";
import { useList } from "./shared";

export function StudentDashboard() {
  const [saved] = useList("rs-saved");
  const [compared] = useList("rs-compare", 4);
  const requests = useRequests();
  const stats: [IconName, string, number][] = [["property", "Saved hostels", saved.length], ["shared", "Comparing", compared.length], ["message", "Requests", requests.length]];

  return (
    <>
      <ul className="mt-6 grid gap-5 sm:grid-cols-3">
        {stats.map(([icon, label, value]) => (
          <li key={label} className="group slab rounded-2xl p-5">
            <IconTile name={icon} size={46} />
            <p className="mt-3 font-display text-4xl font-bold">{value}</p>
            <p className="text-sm font-semibold">{label}</p>
          </li>
        ))}
      </ul>
      <section className="slab mt-7 rounded-3xl p-5">
        <h2 className="font-display text-xl font-semibold">Saved</h2>
        {saved.length === 0 && <p className="mt-2 text-sm text-muted">Nothing saved yet.</p>}
        <ul className="mt-2">
          {hostels.filter((h) => saved.includes(h.id)).map((h) => (
            <li key={h.id} className="py-2 text-sm"><Link href={`/hostels/${h.id}`} className="font-semibold text-primary underline">{h.name}</Link>, {h.area}</li>
          ))}
        </ul>
      </section>
      <section className="slab mt-7 rounded-3xl p-5">
        <h2 className="font-display text-xl font-semibold">Before you pay for a room</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
          <li>Visit the room, or have someone you trust visit it.</li>
          <li>Confirm who owns or manages it before sending money.</li>
          <li>Get the price, charges and refund terms in writing, and keep your receipt.</li>
        </ul>
      </section>
    </>
  );
}
