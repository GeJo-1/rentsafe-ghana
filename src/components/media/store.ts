"use client";

import { useEffect, useState } from "react";
import type { Media } from "@/lib/domain/media";

// Files are too big for localStorage, so they go in the browser's database (IndexedDB).
function run<T>(mode: IDBTransactionMode, work: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open("rentsafe-media", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("items", { keyPath: "id" });
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const transaction = open.result.transaction("items", mode);
      const request = work(transaction.objectStore("items"));
      transaction.oncomplete = () => {
        open.result.close();
        resolve(request.result);
      };
      transaction.onabort = () => reject(transaction.error);
    };
  });
}

const changed = () => window.dispatchEvent(new Event("rs-media"));
export const putMedia = async (items: Media[]) => {
  for (const item of items) await run("readwrite", (s) => s.put(item));
  changed();
};
export const removeMedia = async (id: string) => {
  await run("readwrite", (s) => s.delete(id));
  changed();
};

export function useMedia(owner: string): Media[] {
  const [items, setItems] = useState<Media[]>([]);
  useEffect(() => {
    let live = true;
    const load = () =>
      run<Media[]>("readonly", (s) => s.getAll())
        .then((all) => live && setItems(all.filter((m) => m.owner === owner).sort((a, b) => a.order - b.order)))
        .catch(() => {});
    load();
    window.addEventListener("rs-media", load);
    return () => {
      live = false;
      window.removeEventListener("rs-media", load);
    };
  }, [owner]);
  return items;
}
