"use client";

import { useRef } from "react";

// Clears everything the demo saved in this browser. Theme and sidebar choices stay.
function wipe() {
  Object.keys(localStorage)
    .filter((key) => key.startsWith("rs-") && key !== "rs-theme" && key !== "rs-folded")
    .forEach((key) => localStorage.removeItem(key));
  // A full page load is deliberate: it also clears what is held in memory.
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination
  const done = () => window.location.assign("/login");
  const request = indexedDB.deleteDatabase("rentsafe-media");
  request.onsuccess = done;
  request.onerror = done;
  request.onblocked = done; // another open tab finishes the job when it closes
}

export function ResetDemo() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()} className="slab rounded-lg px-4 py-2 text-sm font-semibold text-danger">
        Reset whole demo
      </button>
      <dialog ref={dialog} aria-label="Reset whole demo" className="m-auto w-[min(24rem,92vw)] rounded-3xl border border-line bg-surface p-6 text-ink backdrop:bg-black/60">
        <p className="font-display text-xl font-semibold">Start the demo again?</p>
        <p className="mt-2 text-sm text-muted">This removes everything added in this browser: records, accounts, hostels, listings, payments and photos.</p>
        <div className="mt-5 flex gap-3">
          <button type="button" onClick={wipe} className="btn-3d rounded-lg px-4 py-2 text-sm font-semibold">Reset everything</button>
          <button type="button" autoFocus onClick={() => dialog.current?.close()} className="slab rounded-lg px-4 py-2 text-sm font-semibold">Cancel</button>
        </div>
      </dialog>
    </>
  );
}
