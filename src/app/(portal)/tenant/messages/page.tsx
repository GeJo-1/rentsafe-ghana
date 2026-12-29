"use client";

import { Messages } from "@/components/inbox/pages";
import { useTenantId } from "@/components/tenant/session";

export default function Page() {
  const me = useTenantId();
  return <Messages key={me} me={me} />;
}
