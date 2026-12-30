import type { ReactNode } from "react";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function InfoPage({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-2xl px-5 py-12">
        <h1 className="font-display text-4xl font-bold">{title}</h1>
        {note && <p className="mt-5 rounded-xl border-2 border-warn p-4 text-sm font-semibold text-warn">{note}</p>}
        <div className="mt-8 space-y-5">{children}</div>
      </main>
      <SiteFooter />
    </>
  );
}

export function Block({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section className="slab rounded-2xl p-5">
      <h2 className="font-display text-xl font-semibold">{heading}</h2>
      <div className="mt-2 space-y-2 text-muted">{children}</div>
    </section>
  );
}
