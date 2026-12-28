import Link from "next/link";
import { IconTile, type IconName } from "@/components/icons";

export const now = ["Receive enquiries and reservation requests", "Reply, accept or decline", "Update prices and available spaces"];
export const planned = ["Create listings and room types", "Photos, video and virtual tours", "Charges and facilities editing", "Resident messages and reviews", "Performance reports", "Several branches and staff permissions"];

export function OfferLists() {
  return (
    <div className="grid gap-7 md:grid-cols-2">
      {[["In the demo now", now, true], ["Planned", planned, false]].map(([title, items, live]) => (
        <div key={String(title)} className="slab rounded-3xl p-6">
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${live ? "btn-3d" : "well text-warn"}`}>{String(title)}</span>
          <ul className="mt-5 list-disc space-y-2 pl-5">
            {(items as string[]).map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function ForOperators() {
  return (
    <section id="operators" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="font-display text-3xl font-bold sm:text-4xl">For hostel operators: fill rooms with fewer phone calls</h2>
      <p className="mt-3 text-muted">Keep prices, spaces and student requests in one place.</p>
      <div className="mt-10"><OfferLists /></div>
      <Link href="/hostel-operators" className="btn-3d mt-9 inline-block rounded-xl px-6 py-3.5 font-semibold">Join as a hostel operator</Link>
    </section>
  );
}

const checks: [IconName, string, string][] = [
  ["tenant", "Identity check", "Who the operator is."],
  ["agreement", "Authorisation check", "Whether they may let this property."],
  ["documents", "Listing check", "Whether the written details are complete and consistent."],
  ["inspection", "Property assessment", "Whether someone has seen the rooms and facilities."],
  ["message", "Student review", "A student’s opinion."],
  ["acknowledged", "Verified-stay review", "A review from someone whose stay was confirmed."],
];

export function Assessment() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="font-display text-3xl font-bold sm:text-4xl">What a check means</h2>
      <p className="mt-3 max-w-xl text-muted">Each is separate. None is being carried out yet, so no sample listing is verified.</p>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {checks.map(([icon, title, text]) => (
          <li key={title} className="group slab flex gap-4 rounded-2xl p-5">
            <IconTile name={icon} size={42} />
            <span><span className="block font-semibold">{title}</span><span className="text-sm text-muted">{text}</span></span>
          </li>
        ))}
      </ul>
    </section>
  );
}
