import Link from "next/link";
import { IconTile } from "@/components/icons";

const groups: [string, [string, string][]][] = [
  ["Product", [["Features", "/#features"], ["How it works", "/#how-it-works"], ["Security", "/#security"], ["FAQs", "/#faq"], ["Rights and responsibilities", "/rights"]]],
  ["Who it is for", [["Student Accommodation", "/students"], ["For Hostel Operators", "/hostel-operators"], ["For Tenants", "/tenants"], ["For Landlords", "/landlords"], ["For Property Managers", "/property-managers"], ["Rental Support", "/rental-support"]]],
  ["Company", [["About", "/about"], ["Partnerships", "/partnerships"], ["Contact", "/coming-soon"], ["Privacy Policy", "/coming-soon"], ["Terms of Service", "/coming-soon"]]],
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="flex items-center gap-3 font-display text-xl font-bold">
            <IconTile name="shared" size={34} /> RentSafe
          </p>
          <p className="mt-4 text-sm text-muted">Clear tenancy records for Ghana.</p>
        </div>
        {groups.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <h2 className="font-semibold">{title}</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {links.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="text-muted hover:text-primary">{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="mx-auto max-w-6xl border-t border-line px-5 py-6 text-xs text-muted">
        RentSafe is a prototype record-keeping tool. It is not a government platform, legal adviser or dispute-resolution service.
      </p>
    </footer>
  );
}
