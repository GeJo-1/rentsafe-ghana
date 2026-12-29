"use client";

import { useSyncExternalStore } from "react";
import type { Database } from "../domain/types";
import { seed } from "./seed";

// Stands in for the server. Supabase will replace this file, and the screens can stay as they are.
const KEY = "rs-data-v4";
let current: Database | null = null;
const listeners = new Set<() => void>();

function read(): Database {
  if (!current) {
    try {
      current = JSON.parse(localStorage.getItem(KEY) ?? "null") ?? seed;
    } catch {
      current = seed;
    }
  }
  return current!;
}

export function save(next: Database) {
  current = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((update) => update());
}

export function resetData() {
  save(seed);
}

function subscribe(update: () => void) {
  listeners.add(update);
  // Keep two open tabs in step with each other.
  const sync = (event: StorageEvent) => {
    if (event.key !== KEY) return;
    current = null;
    update();
  };
  window.addEventListener("storage", sync);
  return () => {
    listeners.delete(update);
    window.removeEventListener("storage", sync);
  };
}

export function useDatabase(): Database {
  return useSyncExternalStore(subscribe, read, () => seed);
}
