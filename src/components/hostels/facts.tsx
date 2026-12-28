"use client";

import { RequestForm } from "./requests";
import { useHostels } from "./store";

export function LiveDetails({ id }: { id: string }) {
  const h = useHostels().find((x) => x.id === id)!;
  const facts = [["Campus", h.campus], ["Distance", `${h.km} km`], ["Room", h.room], ["Spaces", h.spaces ? String(h.spaces) : "Full"], ["Price", `GH₵ ${h.price.toLocaleString("en-GH")} a bed for the academic year`], ["Other charges", h.extra], ["Listing checks", "Not assessed"], ["Last updated", h.updated]];
  return (
    <>
      <dl className="well mt-6 divide-y divide-line rounded-2xl px-4">
        {facts.map(([term, value]) => (
          <div key={term} className="flex flex-wrap justify-between gap-2 py-3 text-sm">
            <dt className="text-muted">{term}</dt>
            <dd className="font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
      <h2 className="mt-6 font-display text-xl font-semibold">Facilities</h2>
      <ul className="mt-3 flex flex-wrap gap-3">
        {h.facilities.map((f) => <li key={f} className="slab rounded-lg px-3 py-2 text-sm font-semibold">{f}</li>)}
      </ul>
      <RequestForm hostel={h} />
    </>
  );
}
