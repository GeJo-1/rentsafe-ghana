import { TenancyRecord } from "@/components/record/tenancy-record";
import { seed } from "@/lib/data/seed";

// Build one page for each sample tenancy.
export function generateStaticParams() {
  return seed.tenancies.map((t) => ({ tenancyId: t.id }));
}

export default async function LandlordTenancy({ params }: { params: Promise<{ tenancyId: string }> }) {
  const { tenancyId } = await params;
  return <TenancyRecord me="ama" tenancyId={tenancyId} />;
}
