import { IconTile } from "@/components/icons";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Tilt } from "@/components/ui/tilt";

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
          <button className="btn-3d mt-8 rounded-lg px-6 py-3 font-semibold">
            Get Started
          </button>
        </div>

        <Tilt>
          <div aria-hidden className="slab absolute inset-0 rounded-2xl [transform:translateZ(-60px)_rotate(6deg)]" />
          <div aria-hidden className="slab absolute inset-0 rounded-2xl [transform:translateZ(-30px)_rotate(3deg)]" />
          <article className="slab relative rounded-2xl p-7">
            <p className="text-sm text-muted">Rent payment, East Legon, Unit B2</p>
            <p className="mt-2 font-display text-4xl font-bold tabular-nums">GH₵ 7,200.00</p>
            <p className="mt-1 text-sm text-muted">Covers January to June 2027</p>
            <p className="mt-6 border-t border-line pt-4 text-sm font-semibold text-warn">
              Awaiting acknowledgement
            </p>
          </article>
          <div className="slab absolute -right-3 -top-9 flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold [transform:translateZ(70px)]">
            <IconTile name="evidence" size={36} /> Receipt attached
          </div>
        </Tilt>
      </section>

      <section className="mt-20 grid grid-cols-3 gap-4 sm:grid-cols-6">
        {swatches.map(([name, colour]) => (
          <div key={name}>
            <div className={`h-16 rounded-lg border border-line shadow-[0_6px_0_var(--edge)] ${colour}`} />
            <p className="mt-2 text-sm text-muted">{name}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
