"use client";

import { useSyncExternalStore } from "react";
import { hostels, type Hostel } from "@/lib/data/hostels";
import type { Listing, Request } from "@/lib/domain/requests";

// A value kept in this browser and shared by every component that reads it.
function createStore<T>(key: string, fallback: T) {
  const listeners = new Set<() => void>();
  let current: T | undefined;
  const read = () => {
    if (current === undefined) {
      try {
        current = JSON.parse(localStorage.getItem(key) ?? "null") ?? fallback;
      } catch {
        current = fallback;
      }
    }
    return current as T;
  };
  const save = (next: T) => {
    current = next;
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {}
    listeners.forEach((update) => update());
  };
  const subscribe = (update: () => void) => {
    listeners.add(update);
    return () => void listeners.delete(update);
  };
  const use = () => useSyncExternalStore(subscribe, read, () => fallback);
  return { use, save };
}

export const requestStore = createStore<Request[]>("rs-requests", []);
export const listingStore = createStore<Record<string, Listing & { updated: string }>>("rs-listings", {});

/** The sample hostels with any changes the operator has made. */
export function useHostels(): Hostel[] {
  const changes = listingStore.use();
  return hostels.map((h) => ({ ...h, ...changes[h.id] }));
}
