import { InfoPage } from "@/components/marketing/info-page";

const topics = [
  ["How do I try the demo?", "Open Sign In and choose an account. No password is needed."],
  ["How do I start again?", "Choose Reset whole demo on the sign-in page."],
  ["How does a tenant join?", "A landlord creates the tenancy and sends an invitation. A tenant can also register first and ask to be connected."],
  ["Why can’t someone else see my changes?", "Everything is saved in your browser only."],
  ["Is a payment real?", "No. Payments and receipts are simulated."],
  ["Is a listing verified?", "No. Listings are invented and no checks have been carried out."],
];

export default function Help() {
  return (
    <InfoPage title="Help">
      {topics.map(([question, answer]) => (
        <details key={question} name="help" className="slab rounded-xl px-5">
          <summary className="cursor-pointer py-4 font-semibold">{question}</summary>
          <p className="pb-4 text-muted">{answer}</p>
        </details>
      ))}
    </InfoPage>
  );
}
