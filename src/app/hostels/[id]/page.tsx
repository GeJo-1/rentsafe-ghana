import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { HostelFrame } from "@/components/hostels/frame";
import { RequestForm } from "@/components/hostels/requests";
import { Building } from "@/components/hostels/shared";
import { hostels } from "@/lib/data/hostels";

export function generateStaticParams() {
  return hostels.map((h) => ({ id: h.id }));
}

async function Details({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const h = hostels.find((x) => x.id === id);
  if (!h) notFound();
  const facts = [["Campus", h.campus], ["Distance", `${h.km} km`], ["Room", h.room], ["Spaces", h.spaces ? String(h.spaces) : "Full"], ["Price", `GH₵ ${h.price.toLocaleString("en-GH")} a bed for the academic year`], ["Other charges", h.extra], ["Listing checks", "Not assessed"], ["Last updated", h.updated]];
  return (
    <article className="slab mt-6 rounded-3xl p-6">
      <Building floors={2 + (h.name.length % 3)} />
      <h1 className="mt-6 font-display text-4xl font-bold">{h.name}</h1>
      <p className="text-muted">{h.area}</p>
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
      <Link href="/hostels" className="btn-3d mt-8 inline-block rounded-lg px-5 py-3 text-sm font-semibold">Back to search</Link>
    </article>
  );
}

export default function HostelPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <HostelFrame>
      <Suspense fallback={<p className="mt-6 text-muted">Opening hostel…</p>}>
        <Details params={params} />
      </Suspense>
    </HostelFrame>
  );
}
