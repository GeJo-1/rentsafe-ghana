"use client";

import Link from "next/link";
import { Gallery } from "@/components/media/gallery";
import { ReviewList } from "@/components/student/screens";
import { RequestForm } from "./requests";
import { Building } from "./shared";
import { useHostels } from "./store";

export function LiveDetails({ id }: { id: string }) {
  const h = useHostels().find((x) => x.id === id);
  if (!h) return <p className="slab mt-6 rounded-2xl p-6">This listing is not stored in this browser.</p>;
  const facts = [["Campus", h.campus], ["Distance", `${h.km} km`], ["Room", h.room], ["Spaces", h.spaces ? String(h.spaces) : "Full"], ["Price", `GH₵ ${h.price.toLocaleString("en-GH")} a bed for the academic year`], ["Other charges", h.extra], ["Listing checks", "Not assessed"], ["Last updated", h.updated]];
  return (
    <article className="slab mt-6 rounded-3xl p-6">
      <Building floors={2 + (h.name.length % 3)} />
      <h1 className="mt-6 font-display text-4xl font-bold">{h.name}</h1>
      <p className="text-muted">{h.area}</p>
      {h.rooms && (
        <ul className="mt-5 grid gap-4 sm:grid-cols-3">
          {h.rooms.map((r) => (
            <li key={r.type} className="slab rounded-xl p-3 text-sm"><span className="block font-semibold">{r.type}</span>GH₵ {r.price.toLocaleString("en-GH")}, {r.spaces ? `${r.spaces} ${r.spaces === 1 ? "space" : "spaces"}` : "full"}</li>
          ))}
        </ul>
      )}
      <dl className="well mt-6 divide-y divide-line rounded-2xl px-4">
        {facts.map(([term, value]) => (
          <div key={term} className="flex flex-wrap justify-between gap-2 py-3 text-sm">
            <dt className="text-muted">{term}</dt>
            <dd className="font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
      <Gallery owner={`hostel:${h.id}`} title="Building and facilities" />
      {(h.rooms?.map((r) => r.type) ?? [h.room]).map((type) => <Gallery key={type} owner={`hostel:${h.id}:${type}`} title={`${type} room`} />)}
      <h2 className="mt-6 font-display text-xl font-semibold">Facilities</h2>
      <ul className="mt-3 flex flex-wrap gap-3">
        {h.facilities.map((f) => <li key={f} className="slab rounded-lg px-3 py-2 text-sm font-semibold">{f}</li>)}
      </ul>
      <h2 className="mt-6 font-display text-xl font-semibold">Reviews</h2>
      <ReviewList hostelId={h.id} />
      <RequestForm hostel={h} />
      <Link href="/hostels" className="btn-3d mt-8 inline-block rounded-lg px-5 py-3 text-sm font-semibold">Back to search</Link>
    </article>
  );
}
