"use client";

import { useState } from "react";
import { save } from "@/lib/data/store";
import { reportRepair, type NewRepair } from "@/lib/domain/rules";
import type { Database } from "@/lib/domain/types";

const field = "mt-1 w-full rounded-lg border border-line bg-surface px-3 py-2.5";

export function RepairForm({ db, me, tenancyId }: { db: Database; me: string; tenancyId: string }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Plumbing");
  const [priority, setPriority] = useState<NewRepair["priority"]>("Medium");
  const [description, setDescription] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);
  const [sent, setSent] = useState(false);

  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        if (!title.trim()) return;
        save(reportRepair(db, me, { tenancyId, title, category, priority, description, photos }));
        setTitle("");
        setDescription("");
        setPhotos([]);
        event.currentTarget.reset();
        setSent(true);
      }}
    >
      <label className="block text-sm font-semibold">
        What needs fixing?
        <input required pattern=".*\S.*" maxLength={60} value={title} onChange={(e) => { setTitle(e.target.value); setSent(false); }} className={field} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          Category
          <select value={category} onChange={(e) => setCategory(e.target.value)} className={field}>
            {["Plumbing", "Electrical", "Doors and windows", "Structure", "Other"].map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold">
          Priority
          <select value={priority} onChange={(e) => setPriority(e.target.value as NewRepair["priority"])} className={field}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </label>
      </div>
      <label className="block text-sm font-semibold">
        Details (optional)
        <textarea rows={3} maxLength={500} value={description} onChange={(e) => setDescription(e.target.value)} className={field} />
      </label>
      <label className="block text-sm font-semibold">
        Photos (only file names are kept in this demo)
        <input type="file" accept="image/*" multiple onChange={(e) => setPhotos(Array.from(e.target.files ?? [], (f) => f.name))} className="mt-1 block w-full text-sm font-normal" />
      </label>
      <button type="submit" className="btn-3d rounded-lg px-5 py-3 text-sm font-semibold">
        Send request
      </button>
      <p role="status" className="text-sm font-semibold text-primary">{sent && "Sent. Your landlord can now see it."}</p>
    </form>
  );
}
