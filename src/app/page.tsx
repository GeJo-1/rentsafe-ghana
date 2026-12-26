import { sections } from "@/components/marketing/sections";
import { SiteHeader } from "@/components/marketing/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="mx-auto flex min-h-[70vh] max-w-6xl items-center px-5">
          <h1 className="max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-6xl">
            A better rental experience starts with a shared record.
          </h1>
        </section>
        {sections.map(({ id, label }) => (
          <section key={id} id={id} className="mx-auto min-h-[60vh] max-w-6xl scroll-mt-16 border-t border-line px-5 py-16">
            <h2 className="font-display text-3xl font-bold">{label}</h2>
            <p className="mt-3 text-muted">This section is not built yet. It arrives with the landing page.</p>
          </section>
        ))}
      </main>
    </>
  );
}
