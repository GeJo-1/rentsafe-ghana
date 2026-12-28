"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useHostels } from "@/components/hostels/store";
import { SiteHeader } from "@/components/marketing/site-header";
import { MediaStudio } from "@/components/media/studio";

export default function Page() {
  const spaces = useHostels().flatMap((h) => [
    { label: `${h.name}: building and facilities`, owner: `hostel:${h.id}` },
    ...(h.rooms?.map((r) => r.type) ?? [h.room]).map((type) => ({ label: `${h.name}: ${type}`, owner: `hostel:${h.id}:${type}` })),
  ]);
  return (
    <>
      <Suspense>
        <SiteHeader />
      </Suspense>
      <main className="mx-auto max-w-3xl px-5 py-10">
        <h1 className="font-display text-3xl font-bold">Hostel photos and video</h1>
        <p className="mt-2 text-sm text-muted">Stored only in this browser. <Link href="/operator/dashboard" className="text-primary underline">Back to dashboard</Link></p>
        <MediaStudio spaces={spaces} by="Demo operator" />
      </main>
    </>
  );
}
