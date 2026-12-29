"use client";

import { useTenantId } from "@/components/tenant/session";
import { TenancyRecord } from "@/components/record/tenancy-record";
import { useDatabase } from "@/lib/data/store";
import { historyFor } from "@/lib/domain/rules";

export default function TenantTenancy() {
  const me = useTenantId();
  const tenancy = historyFor(useDatabase(), me).current[0];
  return tenancy ? <TenancyRecord key={tenancy.id} me={me} tenancyId={tenancy.id} /> : <p className="slab rounded-2xl p-6">You have no current tenancy.</p>;
}
