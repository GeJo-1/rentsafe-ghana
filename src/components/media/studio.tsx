"use client";

import { useState } from "react";
import { Select } from "@/components/ui/select";
import { canRemove, checkFile, move, type Media } from "@/lib/domain/media";
import { View } from "./gallery";
import { putMedia, removeMedia, useMedia } from "./store";

export function MediaStudio({ spaces, by }: { spaces: { label: string; owner: string }[]; by: string }) {
  const [label, setLabel] = useState("");
  const space = spaces.find((s) => s.label === label) ?? spaces[0];
  const items = useMedia(space.owner);
  const [confirmed, setConfirmed] = useState(false);
  const [message, setMessage] = useState("");
  const save = (next: Media[]) => putMedia(next).catch(() => setMessage("This browser could not save that."));
  const small = "slab rounded-lg px-3 py-1.5 text-xs font-semibold disabled:opacity-40";

  async function add(files: File[]) {
    if (!confirmed) return setMessage("First confirm that these show the actual property.");
    const problems = files.map((f) => checkFile(f.type, f.size)).filter(Boolean);
    const good = files.filter((f) => !checkFile(f.type, f.size));
    await save(good.map((f, i) => ({ id: crypto.randomUUID(), owner: space.owner, purpose: "presentation", name: f.name, type: f.type, caption: "", order: items.length + i, cover: items.length + i === 0, published: false, by, at: new Date().toISOString(), blob: f })));
    setMessage(problems[0] ?? `${good.length} added as a draft. Publish when ready.`);
  }

  return (
    <div className="mt-6 space-y-5">
      <Select label="Gallery" value={space.label} options={spaces.map((s) => ({ value: s.label, icon: "inspection" as const }))} onChange={setLabel} />
      <label className="flex items-start gap-3 text-sm font-semibold">
        <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} className="mt-1 size-5 accent-primary" />
        I confirm these photos and videos show this actual property or room, and contain no private information.
      </label>
      <label onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); add(Array.from(e.dataTransfer.files)); }} className="well block cursor-pointer rounded-2xl border-2 border-dashed border-line p-8 text-center text-sm font-semibold focus-within:border-primary">
        Drop photos or videos here, or choose files
        <input type="file" multiple accept="image/jpeg,image/png,image/webp,video/mp4,video/quicktime" className="sr-only" onChange={(e) => { add(Array.from(e.target.files ?? [])); e.target.value = ""; }} />
      </label>
      <p role="status" className="text-sm font-semibold">{message}</p>
      <ul className="grid gap-5 sm:grid-cols-2">
        {items.map((item, i) => (
          <li key={item.id} className="slab rounded-2xl p-3">
            <View item={item} controls className="aspect-[4/3] w-full rounded-xl object-cover" />
            <p className="mt-2 text-xs font-bold">{item.published ? "Published" : "Draft"}{item.cover && ", cover"}</p>
            <input aria-label={`Caption for ${item.name}`} placeholder="Caption" maxLength={100} defaultValue={item.caption} onBlur={(e) => e.target.value !== item.caption && save([{ ...item, caption: e.target.value }])} className="field text-sm" />
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" className={small} onClick={() => save([{ ...item, published: !item.published }])}>{item.published ? "Unpublish" : "Publish"}</button>
              <button type="button" className={small} disabled={item.cover} onClick={() => save(items.map((m) => ({ ...m, cover: m.id === item.id })))}>Make cover</button>
              <button type="button" className={small} disabled={i === 0} onClick={() => save(move(items, item.id, -1))}>Earlier</button>
              <button type="button" className={small} disabled={i === items.length - 1} onClick={() => save(move(items, item.id, 1))}>Later</button>
              {canRemove(item) && <button type="button" className={`${small} text-danger`} onClick={() => removeMedia(item.id)}>Remove</button>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
