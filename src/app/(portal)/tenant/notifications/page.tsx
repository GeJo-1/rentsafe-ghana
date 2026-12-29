"use client";

import { Notifications } from "@/components/inbox/pages";
import { useTenantId } from "@/components/tenant/session";

export default function Page() {
  const me = useTenantId();
  return <Notifications key={me} me={me} />;
}
