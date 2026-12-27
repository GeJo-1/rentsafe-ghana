"use client";

import { useState } from "react";
import { BlockPicker } from "@/components/ui/block-picker";
import { PhotoPicker } from "@/components/ui/photo-picker";
import { Select } from "@/components/ui/select";
import { save } from "@/lib/data/store";
import { reportRepair, type NewRepair } from "@/lib/domain/rules";
import type { Database } from "@/lib/domain/types";

type Category = "Plumbing" | "Electrical" | "Doors and windows" | "Structure" | "Other";

export function RepairForm({ db, me, tenancyId }: { db: Database; me: string; tenancyId: string }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Category>("Plumbing");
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
        setSent(true);
      }}
    >
      <label className="block text-sm font-semibold">
        What needs fixing?
        <input required pattern=".*\S.*" maxLength={60} value={title} onChange={(e) => { setTitle(e.target.value); setSent(false); }} className="field" />
      </label>
      <Select
        label="Category"
        value={category}
        onChange={setCategory}
        options={[
          { value: "Plumbing", icon: "maintenance" },
          { value: "Electrical", icon: "settings" },
          { value: "Doors and windows", icon: "unit" },
          { value: "Structure", icon: "property" },
          { value: "Other", icon: "documents" },
        ]}
      />
      <BlockPicker label="Priority" value={priority} options={["Low", "Medium", "High"]} onChange={setPriority} />
      <label className="block text-sm font-semibold">
        Details (optional)
        <textarea rows={3} maxLength={500} value={description} onChange={(e) => setDescription(e.target.value)} className="field" />
      </label>
      <PhotoPicker names={photos} onChange={setPhotos} />
      <button type="submit" className="btn-3d rounded-lg px-5 py-3 text-sm font-semibold">
        Send request
      </button>
      <p role="status" className="text-sm font-semibold text-primary">{sent && "Sent. Your landlord can now see it."}</p>
    </form>
  );
}
