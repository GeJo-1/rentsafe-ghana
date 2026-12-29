"use client";

import { Settings } from "@/components/inbox/pages";
import { useTenantId } from "@/components/tenant/session";

export default function Page() {
  const me = useTenantId();
  return <Settings key={me} me={me} />;
}
