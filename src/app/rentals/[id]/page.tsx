import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { HomeFrame } from "@/components/homes/frame";
import { InterestForm } from "@/components/homes/interest";
import { Gallery } from "@/components/media/gallery";
import { homes } from "@/lib/data/homes";

export function generateStaticParams() {
  return homes.map((h) => ({ id: h.id }));
}

async function Details({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const h = homes.find((x) => x.id === id);
  if (!h) notFound();
  const money = (n: number) => `GH₵ ${n.toLocaleString("en-GH")}`;
  const facts = [["Rent", `${money(h.rent)} a month`], ["Advance", `${h.advance} months, ${money(h.rent * h.advance)}`], ["Security deposit", money(h.deposit)], ["Other charges", h.charges], ["Type", h.type], ["Bedrooms and bathrooms", `${h.beds} and ${h.baths}`], ["Furnished", h.furnished ? "Yes" : "No"], ["Parking", h.parking ? "Yes" : "No"], ["Availability", h.available], ["Listed by", h.by], ["Checks completed", "None"], ["Last updated", h.updated]];
  return (
    <article className="slab mt-6 rounded-3xl p-6">
      <h1 className="font-display text-4xl font-bold">{h.title}</h1>
      <p className="text-muted">{h.area}, {h.region}</p>
      <dl className="well mt-5 divide-y divide-line rounded-2xl px-4">
        {facts.map(([term, value]) => (
          <div key={term} className="flex flex-wrap justify-between gap-2 py-3 text-sm"><dt className="text-muted">{term}</dt><dd className="font-semibold">{value}</dd></div>
        ))}
      </dl>
      <Gallery owner={`home:${h.id}`} title="Photos and video" />
      <InterestForm homeId={h.id} />
      <Link href="/find-a-home" className="btn-3d mt-6 inline-block rounded-lg px-5 py-3 text-sm font-semibold">Back to search</Link>
    </article>
  );
}

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <HomeFrame>
      <Suspense fallback={<p className="mt-6 text-muted">Opening property…</p>}><Details params={params} /></Suspense>
    </HomeFrame>
  );
}
