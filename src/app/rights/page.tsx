import type { Metadata } from "next";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";

export const metadata: Metadata = { title: "Rights and responsibilities | RentSafe Ghana" };

// Summaries of the Rent Act, 1963 (Act 220). Awaiting review by a Ghanaian lawyer.
const topics: [title: string, section: string, points: string[]][] = [
  ["Rent in advance", "Section 25(5)", [
    "For a monthly or shorter tenancy, a landlord may not require more than one month’s rent in advance.",
    "For a tenancy of more than six months, the limit is six months’ rent.",
  ]],
  ["Receipts", "Section 33", [
    "The landlord must give a written receipt when rent is paid, showing the premises, whether furnished, the amount, the period and the tenant’s name.",
    "A RentSafe payment record is not that receipt. Keep the one you are given.",
  ]],
  ["Rent cards", "Section 20", [
    "For monthly or shorter tenancies, the landlord must issue a rent card within seven days of the start.",
    "It shows both parties’ names and addresses and the rent.",
  ]],
  ["Ending a tenancy and eviction", "Section 17", [
    "A court may order a tenant out only on grounds set out in the Act. They include unpaid rent, breaking the tenancy’s conditions, nuisance, damage through neglect, and the landlord reasonably needing the home, subject to conditions.",
    "These grounds have exceptions and notice rules. Get advice before acting on either side.",
  ]],
  ["Pressure to leave", "Section 27", [
    "It is an offence to withhold something the tenancy requires, in order to force the tenant out.",
  ]],
  ["Agent fees", "Section 25(1)(c)", [
    "An agent may not charge more than five per cent of one year’s recoverable rent for arranging a tenancy.",
  ]],
  ["Sub-letting", "Section 22", [
    "A monthly tenant needs the landlord’s written consent to sub-let.",
    "Anyone who sub-lets must tell the landlord in writing within fourteen days.",
  ]],
  ["Deposits, repairs and rent increases", "Check your agreement", [
    "These depend on your agreement and on rules we have not yet had reviewed. Put what you agree in writing and ask the Rent Control Department before relying on an assumption.",
  ]],
  ["Preparing a complaint", "Practical steps", [
    "Gather your agreement, receipts, payment records, messages and photos, and write down what happened in date order.",
    "Contact the Rent Control office for the area where the property is. Preparing a pack in RentSafe does not file it.",
  ]],
];

export default function Rights() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-5 py-12">
        <h1 className="font-display text-4xl font-bold">Rights and responsibilities</h1>
        <p className="mt-5 rounded-xl border-2 border-warn p-4 text-sm font-semibold text-warn">
          Draft guidance, not yet reviewed by a lawyer. It summarises parts of the Rent Act, 1963 (Act 220). Later laws may change how it applies. This is not legal advice.
        </p>
        <div className="mt-8 space-y-4">
          {topics.map(([title, section, points]) => (
            <details key={title} className="slab group rounded-2xl px-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="block font-display text-lg font-semibold">{title}</span>
                  <span className="text-xs text-muted">{section}</span>
                </span>
                <span aria-hidden className="text-2xl text-primary transition-transform group-open:rotate-45">+</span>
              </summary>
              <ul className="rise list-disc space-y-2 pb-5 pl-5">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
