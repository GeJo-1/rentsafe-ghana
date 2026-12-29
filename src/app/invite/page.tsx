import { Suspense } from "react";
import { Accept } from "@/components/invites/accept";
import { SiteHeader } from "@/components/marketing/site-header";

export default function Page() {
  return (
    <>
      <Suspense><SiteHeader /></Suspense>
      <main className="mx-auto max-w-md px-5 py-10">
        <h1 className="mb-6 font-display text-3xl font-bold">Your invitation</h1>
        <Suspense fallback={<p>Opening…</p>}><Accept /></Suspense>
      </main>
    </>
  );
}
