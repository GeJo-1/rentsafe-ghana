import Link from "next/link";
import { Building } from "@/components/hostels/shared";

const items = [
  ["Find a place you can call home.", "Browse sample houses, apartments and rooms, compare rent and costs, and ask for a viewing.", "Find a Home", "/find-a-home"],
  ["Find student accommodation that suits you.", "Explore sample hostels around your university, compare rooms and facilities, and send a request.", "Explore Student Accommodation", "/hostels"],
];

export function Discover() {
  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-2">
      {items.map(([title, text, action, href], i) => (
        <div key={href} className="slab flex flex-col gap-4 rounded-3xl p-6">
          <Building floors={i + 2} />
          <h2 className="font-display text-3xl font-bold">{title}</h2>
          <p className="text-muted">{text}</p>
          <Link href={href} className="btn-3d mt-auto self-start rounded-xl px-6 py-3.5 font-semibold">{action}</Link>
        </div>
      ))}
    </section>
  );
}
