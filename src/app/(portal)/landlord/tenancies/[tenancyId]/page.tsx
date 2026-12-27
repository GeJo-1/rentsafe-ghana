import { Suspense } from "react";
import { TenancyRecord } from "@/components/record/tenancy-record";
import { seed } from "@/lib/data/seed";

// Build one page for each sample tenancy.
export function generateStaticParams() {
  return seed.tenancies.map((t) => ({ tenancyId: t.id }));
}

// The ID comes from the web address, so show a placeholder while it is being read.
async function Record({ params }: { params: Promise<{ tenancyId: string }> }) {
  const { tenancyId } = await params;
  return <TenancyRecord me="ama" tenancyId={tenancyId} />;
}

export default function LandlordTenancy({ params }: { params: Promise<{ tenancyId: string }> }) {
  return (
    <Suspense fallback={<p className="slab rounded-2xl p-6 text-muted">Opening tenancy…</p>}>
      <Record params={params} />
    </Suspense>
  );
}
