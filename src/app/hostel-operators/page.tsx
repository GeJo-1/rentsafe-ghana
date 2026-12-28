import Link from "next/link";
import { IconTile } from "@/components/icons";
import { Assessment, OfferLists } from "@/components/marketing/operators";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";

const steps = ["Register your interest", "Confirm who you are and your right to let", "Add rooms, prices and charges", "Publish and answer requests"];
const faqs = [
  ["Can I list a real hostel today?", "No. The operator demo uses invented hostels and nothing is published or sent."],
  ["What will it cost?", "Pricing has not been decided."],
  ["Will my hostel be marked verified?", "Only if the relevant check has actually been completed, and the listing will say which one."],
  ["Can my staff use it?", "Staff accounts and permissions are planned."],
];

export default function HostelOperators() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="mx-auto max-w-6xl px-5 py-16">
          <IconTile name="property" size={88} />
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold sm:text-6xl">Run your hostel with clear listings and tidy requests.</h1>
          <p className="mt-5 max-w-xl text-lg text-muted">Students see your price and spaces. You see every request in one list.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/register" className="btn-3d rounded-xl px-6 py-3.5 font-semibold">List your hostel (simulated)</Link>
            <Link href="/operator/dashboard" className="slab rounded-xl px-6 py-3.5 font-semibold">Try the operator demo</Link>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-5 py-10"><OfferLists /></section>
        <section className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="font-display text-3xl font-bold">How joining will work</h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step} className="slab rounded-2xl p-5">
                <span className="font-display text-4xl font-bold text-primary">{i + 1}</span>
                <p className="mt-2 font-semibold">{step}</p>
              </li>
            ))}
          </ol>
        </section>
        <Assessment />
        <section className="mx-auto max-w-3xl px-5 py-14">
          <h2 className="font-display text-3xl font-bold">Operator questions</h2>
          {faqs.map(([question, answer]) => (
            <details key={question} name="operator-faq" className="slab mt-4 rounded-xl px-5">
              <summary className="cursor-pointer py-4 font-semibold">{question}</summary>
              <p className="pb-4 text-muted">{answer}</p>
            </details>
          ))}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
