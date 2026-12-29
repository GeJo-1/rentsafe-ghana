import { Suspense, type ReactNode } from "react";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";

export function HomeFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <Suspense><SiteHeader /></Suspense>
      <main className="mx-auto max-w-6xl px-5 py-10">
        <p className="rounded-xl border-2 border-warn p-3 text-sm font-semibold text-warn">Demonstration listings. These properties are invented and not available. Drawings are illustrations.</p>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
