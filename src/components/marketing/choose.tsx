import Link from "next/link";
import { IconTile } from "@/components/icons";
import { audiences } from "./audience-data";

export function Choose() {
  return (
    <section id="choose" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20">
      <h2 className="font-display text-3xl font-bold sm:text-4xl">Choose your experience</h2>
      <p className="mt-3 text-muted">Look around first. You don’t need an account.</p>
      <ul className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {audiences.filter((a) => a.href !== "/rental-support").map((a) => (
          <li key={a.href}>
            <Link href={a.href} className="group slab flex h-full flex-col gap-4 rounded-3xl rounded-tr-none p-6 transition duration-300 hover:-translate-y-2">
              <IconTile name={a.icon} size={60} />
              <span className="font-display text-xl font-bold">{a.name}</span>
              <span className="text-sm text-muted">{a.summary}</span>
              <span className="mt-auto text-sm font-bold text-primary">Explore →</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
