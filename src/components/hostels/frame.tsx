import { Suspense, type ReactNode } from "react";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { StudentNav } from "./student-nav";

export function HostelFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <Suspense>
        <SiteHeader />
      </Suspense>
      <main className="mx-auto max-w-6xl px-5 py-10">
        <p className="rounded-xl border-2 border-warn p-3 text-sm font-semibold text-warn">
          Prototype with invented listings. These hostels do not exist. Nothing has been assessed, and there are no reviews.
        </p>
        <Suspense>
          <StudentNav />
        </Suspense>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
