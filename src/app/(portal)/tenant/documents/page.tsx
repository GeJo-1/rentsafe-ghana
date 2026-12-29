"use client";

import { Library } from "@/components/documents/library";
import { useTenantId } from "@/components/tenant/session";

export default function Page() {
  const me = useTenantId();
  return <Library key={me} me={me} />;
}
