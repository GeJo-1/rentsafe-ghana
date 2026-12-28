import Link from "next/link";
import { IconTile, type IconName } from "@/components/icons";

type Card = { id?: string; icon: IconName; status: string; live?: boolean; title: string; text: string; points: string[]; note: string; link?: [string, string] };

const cards: Card[] = [
  {
    icon: "disputed",
    status: "In the demo",
    live: true,
    title: "When there is a disagreement",
    text: "Put the issue, the replies and the evidence in one place.",
    points: ["Report an issue with a reference number", "Agree actions and a resolution", "Prepare a Rent Control complaint pack"],
    note: "RentSafe is not part of Rent Control, and preparing a pack does not file a complaint.",
    link: ["Try it in the demo", "/tenant/issues"],
  },
  {
    id: "students",
    icon: "property",
    status: "Sample preview",
    title: "Student hostels",
    text: "Helping tertiary students find and compare accommodation near campus.",
    points: ["Search by institution and budget", "Compare rooms, facilities and charges", "See exactly which checks a listing has passed"],
    note: "A preview with invented hostels. There are no real listings yet.",
    link: ["Try the sample search", "/hostels"],
  },
];

export function Beyond() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="font-display text-3xl font-bold sm:text-4xl">Beyond the tenancy record</h2>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {cards.map((card) => (
          <article key={card.title} id={card.id} className="group slab scroll-mt-20 flex flex-col rounded-3xl rounded-tr-none p-7 transition duration-300 hover:-translate-y-2">
            <div className="flex items-start justify-between gap-4">
              <IconTile name={card.icon} size={64} />
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${card.live ? "btn-3d" : "well text-warn"}`}>{card.status}</span>
            </div>
            <h3 className="mt-6 font-display text-2xl font-bold">{card.title}</h3>
            <p className="mt-2 text-muted">{card.text}</p>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-sm">
              {card.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-muted">{card.note}</p>
            {card.link && (
              <Link href={card.link[1]} className="btn-3d mt-6 self-start rounded-lg px-5 py-3 text-sm font-semibold">
                {card.link[0]}
              </Link>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
