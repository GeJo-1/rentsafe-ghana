"use client";

import { IconTile } from "@/components/icons";

export default function ErrorPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <IconTile name="maintenance" size={84} />
      <h1 className="font-display text-3xl font-bold">Something went wrong</h1>
      <p className="max-w-sm text-muted">Try loading the page again. Your saved demo records stay in this browser.</p>
      <button type="button" onClick={() => window.location.reload()} className="btn-3d rounded-lg px-5 py-3 font-semibold">Reload page</button>
    </main>
  );
}
