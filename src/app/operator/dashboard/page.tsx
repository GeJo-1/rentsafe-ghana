import { Suspense } from "react";
import { OperatorDashboard } from "@/components/hostels/operator";
import { SiteHeader } from "@/components/marketing/site-header";

export default function Page() {
  return (
    <div data-portal="operator">
      <Suspense>
        <SiteHeader />
      </Suspense>
      <main className="mx-auto max-w-4xl px-5 py-10">
        <p className="rounded-xl border-2 border-warn p-3 text-sm font-semibold text-warn">Demo operator view over invented hostels. There is no sign-in or real security.</p>
        <h1 className="mt-6 font-display text-4xl font-bold">Hostel operator portal</h1>
        <OperatorDashboard />
      </main>
    </div>
  );
}
