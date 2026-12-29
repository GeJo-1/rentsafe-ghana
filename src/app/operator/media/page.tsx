"use client";

import { useHostels } from "@/components/hostels/store";
import { MediaStudio } from "@/components/media/studio";

export default function Page() {
  const spaces = useHostels().flatMap((h) => [
    { label: `${h.name}: building and facilities`, owner: `hostel:${h.id}` },
    ...(h.rooms?.map((r) => r.type) ?? [h.room]).map((type) => ({ label: `${h.name}: ${type}`, owner: `hostel:${h.id}:${type}` })),
  ]);
  return (
    <>
      <h1 className="mt-6 font-display text-3xl font-bold">Hostel photos and video</h1>
      <p className="mt-2 text-sm text-muted">Stored only in this browser.</p>
      <MediaStudio spaces={spaces} by="Demo operator" />
    </>
  );
}
