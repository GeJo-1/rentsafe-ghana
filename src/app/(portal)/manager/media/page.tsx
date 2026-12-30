"use client";

import { useAllHomes } from "@/components/homes/store";
import { MediaStudio } from "@/components/media/studio";
import { useDatabase } from "@/lib/data/store";

export default function Page() {
  const db = useDatabase();
  const homes = useAllHomes();
  const spaces = [
    ...db.properties.filter((p) => p.managerId === "yaw").flatMap((p) => [
      { label: `${p.name}: building and grounds`, owner: `property:${p.id}` },
      ...db.units.filter((u) => u.propertyId === p.id).map((u) => ({ label: `${p.name}: ${u.name}`, owner: `unit:${u.id}` })),
    ]),
    ...homes.filter((h) => h.by === "Yaw Asante").map((h) => ({ label: `Listing: ${h.title}`, owner: `home:${h.id}` })),
  ];
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-display text-3xl font-bold">Photos and video</h1>
      <p className="mt-2 text-sm text-muted">Only for properties you manage. Stored in this browser.</p>
      <MediaStudio spaces={spaces} by="Yaw Asante" />
    </div>
  );
}
