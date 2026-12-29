"use client";

import { ComplaintPack } from "@/components/complaint/pack";
import { useTenantId } from "@/components/tenant/session";

export default function Page() {
  const me = useTenantId();
  return <ComplaintPack key={me} me={me} role="tenant" />;
}
