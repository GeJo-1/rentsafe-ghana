"use client";

import { useSyncExternalStore } from "react";
import { hostels, type Hostel } from "@/lib/data/hostels";
import { summarise, type Listing, type Request } from "@/lib/domain/requests";

// A value kept in this browser and shared by every component that reads it.
export function createStore<T>(key: string, fallback: T) {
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
  return { use, save, read };
}

export const requestStore = createStore<Request[]>("rs-requests", []);
export const listingStore = createStore<Record<string, Listing & { updated: string }>>("rs-listings", {});

export const addedStore = createStore<Hostel[]>("rs-added", []);

/** Sample hostels with operator changes, plus listings added in this browser. */
export function useHostels(): Hostel[] {
  const changes = listingStore.use();
  const added = addedStore.use();
  return [...hostels.map((h) => ({ ...h, ...changes[h.id] })), ...added.map((h) => (h.rooms ? { ...h, ...summarise(h.rooms) } : h))];
}

/** Removes one space when a reservation is confirmed. Returns false if there is none. */
export function takeSpace(hostel: Hostel, room?: string): boolean {
  const updated = new Date().toISOString().slice(0, 10);
  if (hostel.rooms) {
    if (!hostel.rooms.some((r) => r.type === room && r.spaces > 0)) return false;
    const rooms = hostel.rooms.map((r) => (r.type === room ? { ...r, spaces: r.spaces - 1 } : r));
    addedStore.save(addedStore.read().map((h) => (h.id === hostel.id ? { ...h, rooms, updated } : h)));
  } else {
    if (!hostel.spaces) return false;
    listingStore.save({ ...listingStore.read(), [hostel.id]: { price: hostel.price, spaces: hostel.spaces - 1, updated } });
  }
  return true;
}
