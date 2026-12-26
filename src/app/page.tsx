import { Audiences } from "@/components/marketing/audiences";
import { Features } from "@/components/marketing/features";
import { Hero } from "@/components/marketing/hero";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { Problem } from "@/components/marketing/problem";
import { SiteHeader } from "@/components/marketing/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="overflow-x-clip">
        <Hero />
        <Problem />
        <Features />
        <HowItWorks />
        <Audiences />
        <section id="faq" className="mx-auto min-h-[60vh] max-w-6xl scroll-mt-16 border-t border-line px-5 py-16">
          <h2 className="font-display text-3xl font-bold">FAQ</h2>
          <p className="mt-3 text-muted">This section is not built yet. It arrives in the next step.</p>
        </section>
      </main>
    </>
  );
}
