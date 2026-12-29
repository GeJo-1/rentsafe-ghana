"use client";

import { Inspections } from "@/components/inspections/inspections";
import { useTenantId } from "@/components/tenant/session";

export default function Page() {
  const me = useTenantId();
  return <Inspections key={me} me={me} />;
}
