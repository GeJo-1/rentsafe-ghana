"use client";

import { MediaStudio } from "@/components/media/studio";
import { useDatabase } from "@/lib/data/store";

export default function Page() {
  const db = useDatabase();
  const spaces = db.properties.filter((p) => p.ownerId === "ama").flatMap((p) => [
    { label: `${p.name}: building and grounds`, owner: `property:${p.id}` },
    ...db.units.filter((u) => u.propertyId === p.id).map((u) => ({ label: `${p.name}: ${u.name}`, owner: `unit:${u.id}` })),
  ]);
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-display text-3xl font-bold">Property photos and video</h1>
      <p className="mt-2 text-sm text-muted">For showing a property. Condition evidence belongs under Inspections. Stored only in this browser.</p>
      <MediaStudio spaces={spaces} by="Ama Owusu" />
    </div>
  );
}
