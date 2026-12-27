import Link from "next/link";
import { RecordDemo } from "./record-demo";

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 lg:grid-cols-[1.1fr_1fr] lg:py-20">
      <div className="rise">
        <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-6xl">
          A better rental experience starts with a shared record.
        </h1>
        <p className="mt-6 max-w-lg text-lg text-muted">
          One place for Ghana’s renters, landlords and property managers to keep tenancy records, with student accommodation on the way.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Link href="/coming-soon" className="btn-3d rounded-xl px-6 py-3.5 font-semibold">
            Get Started
          </Link>
          <a href="#choose" className="slab rounded-xl px-6 py-3.5 font-semibold">
            Explore RentSafe
          </a>
          <Link href="/students" className="slab rounded-xl px-6 py-3.5 font-semibold">
            Student accommodation
          </Link>
        </div>
      </div>
      <RecordDemo />
    </section>
  );
}
