import Link from "next/link";
import { IconTile, type IconName } from "@/components/icons";

const without = ["Receipts scattered across phones", "Terms remembered differently", "No photos from move-in day"];
const withRecord = ["Each payment with its evidence", "Agreed terms both sides can read", "A dated history of the property"];

const trust: { icon: IconName; title: string; text: string }[] = [
  { icon: "security", title: "Private by design", text: "The plan is that only people on a tenancy, and those they authorise, can open its records." },
  { icon: "timeline", title: "History is kept", text: "Corrections are added beside the original entry, not written over it." },
  { icon: "disputed", title: "Both sides can respond", text: "A claim is shown as a claim. The other party can acknowledge or dispute it." },
];

const faqs = [
  ["How do I create an account?", "Accounts are not open yet. You can try the demo, which uses sample data."],
  ["Can landlords and tenants both use it?", "Yes. Each has their own view of the same tenancy record. Property managers can act for landlords."],
  ["Is an acknowledgement a signature?", "No. It records that someone has seen an entry. It does not mean they agree with every fact in it."],
  ["Does RentSafe verify Mobile Money or bank payments?", "No. Payment entries and receipts are submitted by users."],
  ["Can I attach photos, videos and documents?", "In the demo you can try receipts, inspection photos and PDF or image documents, stored only in your browser. Video and Office files are planned."],
  ["Can I find a student hostel on RentSafe?", "Not yet. Student hostel discovery is planned and there are no listings today."],
  ["Is RentSafe part of Rent Control?", "No. RentSafe is not a government platform and is not endorsed by the Rent Control Department."],
  ["Will my information be private?", "Do not enter real personal information into this prototype. Accounts and secure storage are not built yet."],
  ["How much does it cost?", "The prototype is free. Pricing has not been decided."],
];

function Stack({ title, items, good }: { title: string; items: string[]; good?: boolean }) {
  return (
    <div className={`slab rounded-3xl p-7 transition duration-300 hover:-translate-y-2 ${good ? "lg:-translate-y-3" : "opacity-90"}`}>
      <h3 className="font-display text-xl font-semibold">{title}</h3>
      <ul className="mt-5 space-y-4">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-3">
            {good ? <IconTile name="acknowledged" size={32} /> : <span aria-hidden className="well size-8 shrink-0 rounded-lg" />}
            <span className={good ? "" : "text-muted"}>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Closing() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">The RentSafe difference</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <Stack title="Without a shared record" items={without} />
          <Stack title="With RentSafe" items={withRecord} good />
        </div>
      </section>

      <section id="security" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Trust and privacy</h2>
        <p className="mt-3 max-w-xl text-muted">These are the principles RentSafe is being built on. The prototype has no accounts or secure storage yet.</p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {trust.map((item) => (
            <div key={item.title} className="group slab rounded-2xl p-6">
              <IconTile name={item.icon} />
              <h3 className="mt-6 font-display text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-3xl scroll-mt-16 px-5 py-20">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Questions people ask</h2>
        <div className="mt-8 space-y-4">
          {faqs.map(([question, answer]) => (
            <details key={question} name="faq" className="slab group rounded-xl px-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                {question}
                <span aria-hidden className="text-2xl text-primary transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="rise pb-5 text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="slab rounded-3xl px-6 py-14 text-center">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold text-balance sm:text-5xl">Write it down once. Agree on what happened.</h2>
          <Link href="/coming-soon" className="btn-3d mt-9 inline-block rounded-xl px-7 py-4 font-semibold">
            Create your account
          </Link>
        </div>
      </section>
    </>
  );
}
