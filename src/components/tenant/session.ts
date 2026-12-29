"use client";

import { createStore } from "@/components/hostels/store";
import { useDatabase } from "@/lib/data/store";

// Stands in for sign-in: which demo tenant this browser is using.
export const tenantSession = createStore<string>("rs-tenant", "kofi");

export function useTenantId(): string {
  const id = tenantSession.use();
  return useDatabase().people.some((p) => p.id === id) ? id : "kofi";
}
