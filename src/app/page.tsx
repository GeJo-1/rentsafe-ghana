import { Features } from "@/components/marketing/features";
import { Hero } from "@/components/marketing/hero";
import { Problem } from "@/components/marketing/problem";
import { sections } from "@/components/marketing/sections";
import { SiteHeader } from "@/components/marketing/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="overflow-x-clip">
        <Hero />
        <Problem />
        <Features />
        {sections
          .filter(({ id }) => id !== "features")
          .map(({ id, label }) => (
            <section key={id} id={id} className="mx-auto min-h-[60vh] max-w-6xl scroll-mt-16 border-t border-line px-5 py-16">
              <h2 className="font-display text-3xl font-bold">{label}</h2>
              <p className="mt-3 text-muted">This section is not built yet. It arrives with the landing page.</p>
            </section>
          ))}
      </main>
    </>
  );
}
