"use client";

import { useState } from "react";
import { IconTile } from "@/components/icons";

export function PhotoPicker({ names, onChange }: { names: string[]; onChange: (names: string[]) => void }) {
  const [over, setOver] = useState(false);
  const add = (files: FileList | null) => {
    const images = Array.from(files ?? []).filter((f) => f.type.startsWith("image/")).map((f) => f.name);
    onChange([...new Set([...names, ...images])]);
  };

  return (
    <div className="text-sm">
      <label
        onDragOver={(event) => {
          event.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(event) => {
          event.preventDefault();
          setOver(false);
          add(event.dataTransfer.files);
        }}
        className={`well flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-dashed p-4 focus-within:border-primary ${over ? "border-primary" : "border-line"}`}
      >
        <IconTile name="inspection" size={40} />
        <span>
          <span className="block font-semibold">Add photos</span>
          <span className="block text-xs text-muted">Drop or choose. Only names are kept in this demo.</span>
        </span>
        <input
          type="file"
          accept="image/*"
          multiple
          className="sr-only"
          onChange={(event) => {
            add(event.target.files);
            event.target.value = "";
          }}
        />
      </label>
      <ul className="mt-2 flex flex-wrap gap-2">
        {names.map((name) => (
          <li key={name} className="slab flex items-center gap-2 rounded-lg px-3 py-1.5">
            <span className="max-w-40 truncate">{name}</span>
            <button type="button" aria-label={`Remove ${name}`} onClick={() => onChange(names.filter((n) => n !== name))} className="font-bold text-muted">
              ×
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
