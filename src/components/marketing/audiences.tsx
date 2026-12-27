import Link from "next/link";
import { IconTile, type IconName } from "@/components/icons";

const landlordPoints = ["Manage rental properties", "Organise tenants and agreements", "Track payment records", "Document property condition", "Keep a maintenance history"];
const tenantPoints = ["Read your tenancy information", "See your payment records", "Submit payment evidence", "Document property condition", "Follow maintenance requests", "Open shared records"];

// Sample block of flats: true means occupied.
const units = [
  ["C1", true], ["C2", false], ["C3", true],
  ["B1", true], ["B2", true], ["B3", true],
  ["A1", true], ["A2", true], ["A3", false],
] as const;

const phoneRows: [IconName, string, string][] = [
  ["payment", "Paid up to", "30 June 2027"],
  ["maintenance", "Kitchen tap", "In progress"],
  ["inspection", "Move-in report", "Acknowledged"],
  ["agreement", "Agreement", "Ends 31 Dec 2027"],
];

const managerPoints = ["See every managed property in one view", "Track which units are let", "Respond to payment records for landlords", "Move repairs through each stage", "Keep a trail of what you have done"];

const workload: [string, string, string, number][] = [
  ["Palm Court", "East Legon", "2 of 3 units let", 2],
  ["Cedar House", "Kumasi", "1 unit vacant", 0],
];

function Points({ items }: { items: string[] }) {
  return (
    <ul className="mt-7 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-3">
          <IconTile name="acknowledged" size={26} />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Audiences() {
  return (
    <>
      <section id="landlords" className="mx-auto grid max-w-6xl scroll-mt-16 items-center gap-14 px-5 py-20 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">For landlords: every unit in view</h2>
          <Points items={landlordPoints} />
        </div>

        <figure className="[perspective:1100px]">
          <div className="mx-auto max-w-sm transition-transform duration-500 [transform:rotateY(-16deg)_rotateX(4deg)] hover:[transform:rotateY(-4deg)]">
            <div aria-hidden className="mx-4 h-5 rounded-t-xl bg-primary shadow-[0_6px_0_var(--edge-primary)]" />
            <ul className="slab mt-1.5 grid grid-cols-3 gap-4 rounded-2xl p-5">
              {units.map(([name, occupied]) => (
                <li key={name} className={`rounded-lg py-5 text-center text-sm font-bold ${occupied ? "btn-3d" : "well text-muted"}`}>
                  {name}
                  <span className="block text-xs font-medium">{occupied ? "Occupied" : "Vacant"}</span>
                </li>
              ))}
            </ul>
          </div>
          <figcaption className="mt-6 text-center text-sm text-muted">Sample property: 7 of 9 units occupied</figcaption>
        </figure>
      </section>

      <section id="tenants" className="mx-auto grid max-w-6xl scroll-mt-16 items-center gap-14 px-5 py-20 lg:grid-cols-2">
        <figure className="order-2 [perspective:1100px] lg:order-1">
          <div className="slab mx-auto w-full max-w-[17rem] rounded-[2.5rem] p-3 transition-transform duration-500 [transform:rotateY(18deg)_rotateZ(-3deg)] hover:[transform:rotateY(4deg)]">
            <div className="well rounded-[2rem] px-3 pb-6 pt-3">
              <div aria-hidden className="mx-auto h-5 w-20 rounded-full bg-ink/80" />
              <p className="mt-5 px-1 font-display text-lg font-bold">Unit B2, East Legon</p>
              <ul className="mt-4 space-y-4">
                {phoneRows.map(([icon, label, value]) => (
                  <li key={label} className="slab flex items-center gap-3 rounded-xl p-3">
                    <IconTile name={icon} size={34} />
                    <div>
                      <p className="text-xs text-muted">{label}</p>
                      <p className="text-sm font-semibold">{value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <figcaption className="mt-6 text-center text-sm text-muted">Sample tenant view</figcaption>
        </figure>
        <div className="order-1 lg:order-2">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">For tenants: your proof, in your pocket</h2>
          <Points items={tenantPoints} />
        </div>
      </section>

      <section id="managers" className="mx-auto grid max-w-6xl scroll-mt-16 items-center gap-14 px-5 py-20 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">For property managers: many doors, one desk</h2>
          <Points items={managerPoints} />
          <Link href="/manager/dashboard" className="btn-3d mt-8 inline-block rounded-lg px-5 py-3 text-sm font-semibold">
            Try the manager demo
          </Link>
        </div>

        <figure className="[perspective:1100px]">
          <ul className="mx-auto max-w-sm space-y-5 transition-transform duration-500 [transform:rotateX(14deg)_rotateZ(-3deg)] hover:[transform:rotateX(3deg)]">
            {workload.map(([property, area, note, repairs], i) => (
              <li key={property} className={`slab flex items-center gap-4 rounded-2xl p-5 ${i ? "translate-x-4" : ""}`}>
                <IconTile name="property" size={48} />
                <div className="flex-1">
                  <p className="font-display text-lg font-bold">{property}</p>
                  <p className="text-xs text-muted">{area}, {note}</p>
                </div>
                <span className={`rounded-lg px-3 py-2 text-xs font-bold ${repairs ? "btn-3d" : "well text-muted"}`}>
                  {repairs} repairs
                </span>
              </li>
            ))}
          </ul>
          <figcaption className="mt-6 text-center text-sm text-muted">Sample manager workload</figcaption>
        </figure>
      </section>
    </>
  );
}
