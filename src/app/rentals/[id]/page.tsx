import { Suspense } from "react";
import { HomeDetails } from "@/components/homes/details";
import { HomeFrame } from "@/components/homes/frame";
import { homes } from "@/lib/data/homes";

export function generateStaticParams() {
  return homes.map((h) => ({ id: h.id }));
}

async function Details({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <HomeDetails id={id} />;
}

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <HomeFrame>
      <Suspense fallback={<p className="mt-6 text-muted">Opening property…</p>}><Details params={params} /></Suspense>
    </HomeFrame>
  );
}
