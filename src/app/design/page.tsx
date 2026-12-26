import { ThemeToggle } from "@/components/ui/theme-toggle";

const swatches = [
  ["Ink", "bg-ink"],
  ["Primary", "bg-primary"],
  ["Teal", "bg-teal"],
  ["Warning", "bg-warn"],
  ["Disputed", "bg-danger"],
  ["Surface", "bg-surface"],
];

export default function DesignPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-display text-xl font-bold">RentSafe</p>
        <ThemeToggle />
      </header>

      <section className="mt-16 grid gap-12 md:grid-cols-2 md:items-center">
        <div>
          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight">
            A better rental experience starts with a shared record.
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted">
            One place for agreements, payments and property condition, seen by both sides.
          </p>
          <button className="mt-8 rounded-lg bg-primary px-6 py-3 font-semibold text-on-primary transition hover:-translate-y-0.5 active:translate-y-0">
            Get Started
          </button>
        </div>

        <div className="relative">
          <div aria-hidden className="absolute inset-0 rotate-3 rounded-2xl border border-line bg-surface" />
          <article className="relative rounded-2xl rounded-tr-none border border-line bg-surface p-7 shadow-sheet">
            <p className="text-sm text-muted">Rent payment, East Legon, Unit B2</p>
            <p className="mt-2 font-display text-4xl font-bold tabular-nums">GH₵ 7,200.00</p>
            <p className="mt-1 text-sm text-muted">Covers January to June 2027</p>
            <p className="mt-6 border-t border-line pt-4 text-sm font-semibold text-warn">
              Awaiting acknowledgement
            </p>
          </article>
        </div>
      </section>

      <section className="mt-20 grid grid-cols-3 gap-4 sm:grid-cols-6">
        {swatches.map(([name, colour]) => (
          <div key={name}>
            <div className={`h-16 rounded-lg border border-line ${colour}`} />
            <p className="mt-2 text-sm text-muted">{name}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
