"use client";

import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
const cache = new Map<string, string[]>();
const empty: string[] = [];

function read(key: string) {
  if (!cache.has(key)) {
    try {
      cache.set(key, JSON.parse(localStorage.getItem(key) ?? "[]"));
    } catch {
      cache.set(key, []);
    }
  }
  return cache.get(key)!;
}

/** A short list kept in this browser, such as saved hostels. */
export function useList(key: string, limit = 50) {
  const list = useSyncExternalStore((update) => { listeners.add(update); return () => void listeners.delete(update); }, () => read(key), () => empty);
  const toggle = (id: string) => {
    const next = list.includes(id) ? list.filter((x) => x !== id) : list.length < limit ? [...list, id] : list;
    cache.set(key, next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {}
    listeners.forEach((update) => update());
  };
  return [list, toggle] as const;
}

// Drawn in code, so no one mistakes it for a photograph of a real building.
export function Building({ floors }: { floors: number }) {
  return (
    <div role="img" aria-label="Illustration of a hostel" className="well flex h-36 items-end justify-center rounded-2xl pb-3 [perspective:600px]">
      <div className="btn-3d rounded-t-lg p-3 [transform:rotateY(-24deg)]">
        {Array.from({ length: floors }, (_, f) => (
          <div key={f} className="mb-1.5 flex gap-2 last:mb-0">
            {[0, 1, 2, 3].map((w) => <span key={w} className="h-4 w-4 rounded-sm bg-white/70" />)}
          </div>
        ))}
      </div>
    </div>
  );
}
