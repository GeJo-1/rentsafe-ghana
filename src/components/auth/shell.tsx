import type { ReactNode } from "react";
import { SiteHeader } from "@/components/marketing/site-header";

export function AuthShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-md px-5 py-12">
        <p className="rounded-xl border-2 border-warn p-3 text-sm font-semibold text-warn">
          Simulated. Nothing is sent, and no real account is created. A tenant demo account is saved in this browser only. Do not use a real password.
        </p>
        <div className="slab rise mt-6 rounded-3xl rounded-tr-none p-6 sm:p-8">
          <h1 className="mb-6 font-display text-3xl font-bold">{title}</h1>
          {children}
        </div>
      </main>
    </>
  );
}

export const validEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
