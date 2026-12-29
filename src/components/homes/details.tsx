"use client";

import Link from "next/link";
import { Gallery } from "@/components/media/gallery";
import { InterestForm } from "./interest";
import { useAllHomes } from "./store";

const money = (n: number) => `GH₵ ${n.toLocaleString("en-GH")}`;

export function HomeDetails({ id }: { id: string }) {
  const h = useAllHomes().find((x) => x.id === id);
  if (!h) return <p className="slab mt-6 rounded-2xl p-6">This listing is not stored in this browser.</p>;
  const facts = [["Rent", `${money(h.rent)} a month`], ["Advance", `${h.advance} months, ${money(h.rent * h.advance)}`], ["Security deposit", money(h.deposit)], ["Other charges", h.charges], ["Type", h.type], ["Bedrooms and bathrooms", `${h.beds} and ${h.baths}`], ["Furnished", h.furnished ? "Yes" : "No"], ["Parking", h.parking ? "Yes" : "No"], ["Availability", h.available], ["Listed by", h.by], ["Checks completed", "None"], ["Last updated", h.updated]];
  return (
    <article className="slab mt-6 rounded-3xl p-6">
      <h1 className="font-display text-4xl font-bold">{h.title}</h1>
      <p className="text-muted">{h.area}, {h.region}</p>
      {h.status !== "Published" && <p className="mt-3 font-bold text-warn">{h.status}: not shown in search</p>}
      <dl className="well mt-5 divide-y divide-line rounded-2xl px-4">
        {facts.map(([term, value]) => (
          <div key={term} className="flex flex-wrap justify-between gap-2 py-3 text-sm"><dt className="text-muted">{term}</dt><dd className="font-semibold">{value}</dd></div>
        ))}
      </dl>
      <Gallery owner={`home:${h.id}`} title="Photos and video" />
      {h.status === "Published" && <InterestForm homeId={h.id} />}
      <Link href="/find-a-home" className="btn-3d mt-6 inline-block rounded-lg px-5 py-3 text-sm font-semibold">Back to search</Link>
    </article>
  );
}
