"use client";

import { TenancyRecord } from "@/components/record/tenancy-record";
import { useDatabase } from "@/lib/data/store";
import { historyFor } from "@/lib/domain/rules";

export default function TenantTenancy() {
  const tenancy = historyFor(useDatabase(), "kofi").current[0];
  return tenancy ? <TenancyRecord key={tenancy.id} me="kofi" tenancyId={tenancy.id} /> : <p className="slab rounded-2xl p-6">You have no current tenancy.</p>;
}
