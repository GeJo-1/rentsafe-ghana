import { IconTile, type IconName } from "@/components/icons";

const people: [IconName, string, string][] = [
  ["unit", "Students", "Accommodation and reservation payments."],
  ["tenant", "Tenants", "Rent payments and a clear history."],
  ["property", "Hostel operators", "Incoming payments matched to reservations."],
  ["landlord", "Landlords", "Rent records and payment monitoring."],
  ["manager", "Property managers", "Payments across the properties they manage."],
];

export function Payments() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <p className="well inline-block rounded-full px-4 py-1 text-xs font-bold text-warn">Live payments: upcoming. The demo is simulated.</p>
      <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">Payments and Rental Records, Connected.</h2>
      <p className="mt-3 max-w-xl text-muted">RentSafe is intended to make accommodation and rent payments easier to follow, with histories and receipts kept beside the tenancy or reservation.</p>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {people.map(([icon, who, text]) => (
          <li key={who} className="group slab rounded-2xl p-5">
            <IconTile name={icon} size={46} />
            <h3 className="mt-4 font-semibold">{who}</h3>
            <p className="mt-1 text-sm text-muted">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
