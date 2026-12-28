import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { HostelFrame } from "@/components/hostels/frame";
import { LiveDetails } from "@/components/hostels/facts";
import { Building } from "@/components/hostels/shared";
import { hostels } from "@/lib/data/hostels";

export function generateStaticParams() {
  return hostels.map((h) => ({ id: h.id }));
}

async function Details({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const h = hostels.find((x) => x.id === id);
  if (!h) notFound();
  return (
    <article className="slab mt-6 rounded-3xl p-6">
      <Building floors={2 + (h.name.length % 3)} />
      <h1 className="mt-6 font-display text-4xl font-bold">{h.name}</h1>
      <p className="text-muted">{h.area}</p>
      <LiveDetails id={h.id} />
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
