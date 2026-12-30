import { Suspense, type ReactNode } from "react";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { StudentNav } from "./student-nav";

export function HostelFrame({ children }: { children: ReactNode }) {
  return (
    <div className="pb-20 lg:pb-0">
      <Suspense>
        <SiteHeader />
      </Suspense>
      <div className="mx-auto flex max-w-7xl flex-wrap gap-x-8 px-5 lg:flex-nowrap">
        <Suspense>
          <StudentNav />
        </Suspense>
        <main className="min-w-0 flex-1 py-8">
          <p className="rounded-xl border-2 border-warn p-3 text-sm font-semibold text-warn">
            Prototype with invented listings. These hostels do not exist. Nothing has been assessed. Reviews are demo entries you add yourself.
          </p>
          {children}
        </main>
      </div>
      <SiteFooter />
    </div>
  );
}
