"use client";

import { useEffect, useRef, useState } from "react";
import { publicView, type Media } from "@/lib/domain/media";
import { useMedia } from "./store";

export function View({ item, className, controls }: { item: Media; className: string; controls?: boolean }) {
  const element = useRef<HTMLImageElement & HTMLVideoElement>(null);
  useEffect(() => {
    if (!item.blob || !element.current) return;
    const url = URL.createObjectURL(item.blob);
    element.current.src = url;
    return () => URL.revokeObjectURL(url);
  }, [item.blob]);
  // eslint-disable-next-line @next/next/no-img-element
  return item.type.startsWith("video") ? <video ref={element} controls={controls} muted className={className} /> : <img ref={element} alt={item.caption || item.name} loading="lazy" className={className} />;
}

export function Gallery({ owner, title }: { owner: string; title: string }) {
  const items = publicView(useMedia(owner));
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const current = items[Math.min(index, items.length - 1)];
  const step = (by: number) => setIndex((index + by + items.length) % items.length);

  return (
    <section className="mt-6">
      <h2 className="font-display text-xl font-semibold">{title}</h2>
      {!current && <p className="mt-2 text-sm text-muted">No photos published in this browser.</p>}
      <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {items.map((item, i) => (
          <li key={item.id} className={i === 0 ? "col-span-2 row-span-2" : ""}>
            <button type="button" aria-label={`Open ${item.caption || item.name}`} onClick={() => { setIndex(i); dialog.current?.showModal(); }} className="slab block size-full overflow-hidden rounded-2xl p-1.5">
              <View item={item} className="aspect-[4/3] size-full rounded-xl object-cover" />
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={dialog} aria-label={title} onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }} className="m-auto w-[min(60rem,96vw)] rounded-3xl border border-line bg-surface p-4 text-ink backdrop:bg-black/80">
        {current && (
          <>
            <View key={current.id} item={current} controls className="max-h-[68vh] w-full object-contain" />
            <p className="mt-3 text-sm font-semibold">{current.caption || "No caption"}</p>
            <p className="text-xs text-muted">Uploaded by the operator or owner on {current.at.slice(0, 10)}. Not independently checked.</p>
            <div className="mt-3 flex gap-3">
              <button type="button" onClick={() => step(-1)} className="slab rounded-lg px-4 py-2 text-sm font-semibold">Previous</button>
              <button type="button" onClick={() => step(1)} className="slab rounded-lg px-4 py-2 text-sm font-semibold">Next</button>
              <button type="button" onClick={() => dialog.current?.close()} className="btn-3d ml-auto rounded-lg px-4 py-2 text-sm font-semibold">Close</button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
