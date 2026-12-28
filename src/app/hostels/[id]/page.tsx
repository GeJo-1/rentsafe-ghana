import { Suspense } from "react";
import { LiveDetails } from "@/components/hostels/facts";
import { HostelFrame } from "@/components/hostels/frame";
import { hostels } from "@/lib/data/hostels";

export function generateStaticParams() {
  return hostels.map((h) => ({ id: h.id }));
}

async function Details({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <LiveDetails id={id} />;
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
