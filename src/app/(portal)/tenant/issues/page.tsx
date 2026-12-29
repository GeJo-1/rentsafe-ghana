"use client";

import { Issues } from "@/components/issues/issues";
import { useTenantId } from "@/components/tenant/session";

export default function Page() {
  const me = useTenantId();
  return <Issues key={me} me={me} />;
}
