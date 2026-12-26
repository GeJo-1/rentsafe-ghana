import { IconTile, type IconName } from "@/components/icons";

const steps: { icon: IconName; title: string; text: string; rise: string }[] = [
  { icon: "tenant", title: "Create an account", text: "Sign up as a landlord, tenant or property manager.", rise: "lg:mt-24" },
  { icon: "property", title: "Set up the tenancy", text: "Add the property, the unit and the agreed terms.", rise: "lg:mt-16" },
  { icon: "message", title: "Invite the other party", text: "Send an invitation so both sides see the same record.", rise: "lg:mt-8" },
  { icon: "shared", title: "Keep it up to date", text: "Add payments, inspections and repairs as they happen.", rise: "" },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20">
      <h2 className="font-display text-3xl font-bold sm:text-4xl">Four steps to a shared record</h2>
      <ol className="mt-12 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.title} className={`group slab rounded-2xl p-6 ${step.rise}`}>
            <div className="flex items-center justify-between">
              <IconTile name={step.icon} size={56} />
              <span className="font-display text-5xl font-bold text-muted/40">{i + 1}</span>
            </div>
            <h3 className="mt-6 font-display text-xl font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
