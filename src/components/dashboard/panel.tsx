import type { ReactNode } from "react";

export function Panel({ id, title, children, className = "" }: { id?: string; title: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`slab scroll-mt-24 rounded-3xl p-5 sm:p-6 ${className}`}>
      <h2 className="mb-4 font-display text-xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}
