"use client";

import { createStore } from "@/components/hostels/store";
import { homes, type Home } from "@/lib/data/homes";

export type Status = "Draft" | "Published" | "Rented" | "Withdrawn";
export type Listing = Home & { status: Status };

export const listingsStore = createStore<Listing[]>("rs-my-homes", []);

/** Sample homes plus every listing made in this browser, with its status. */
export function useAllHomes(): Listing[] {
  return [...homes.map((h) => ({ ...h, status: "Published" as const })), ...listingsStore.use()];
}
