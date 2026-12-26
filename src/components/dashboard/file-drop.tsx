"use client";

import { useState } from "react";
import { IconTile } from "@/components/icons";

const allowed = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
const limit = 10 * 1024 * 1024;

// Chooses one file and checks it. Nothing leaves the device in this prototype.
export function FileDrop({ file, onFile }: { file: File | null; onFile: (file: File | null) => void }) {
  const [error, setError] = useState("");
  const [over, setOver] = useState(false);

  function pick(next?: File) {
    if (!next) return;
    if (!allowed.includes(next.type)) return setError("Use a JPG, PNG, WEBP or PDF file.");
    if (next.size > limit) return setError("The file must be 10 MB or smaller.");
    setError("");
    onFile(next);
  }

  return (
    <div>
      <label
        onDragOver={(event) => {
          event.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(event) => {
          event.preventDefault();
          setOver(false);
          pick(event.dataTransfer.files[0]);
        }}
        className={`well flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed p-5 text-center focus-within:border-primary ${over ? "border-primary" : "border-line"}`}
      >
        <IconTile name="evidence" size={44} />
        <span className="text-sm font-semibold">{file ? file.name : "Drop your receipt here, or choose a file"}</span>
        <span className="text-xs text-muted">JPG, PNG, WEBP or PDF, up to 10 MB</span>
        <input type="file" accept={allowed.join(",")} className="sr-only" onChange={(event) => pick(event.target.files?.[0])} />
      </label>
      {file && (
        <button type="button" onClick={() => onFile(null)} className="mt-2 text-sm font-semibold text-muted underline">
          Remove file
        </button>
      )}
      <p role="alert" className="text-sm text-danger">{error}</p>
    </div>
  );
}
