"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, IconTile, type IconName } from "@/components/icons";

const items: [string, string, IconName, string?][] = [
  ["Dashboard", "Home", "dashboard", "/student/dashboard"], ["Find hostels", "Find", "property", "/hostels"], ["Saved hostels", "Saved", "evidence", "/student/saved"],
  ["Compare hostels", "Compare", "shared", "/hostels#compare"], ["Enquiries and reservations", "Requests", "message", "/student/requests"],
  ["Payments and receipts", "Pay", "payment", "/student/payments"],
  ["Explore map", "Map", "inspection", "/student/map"], ["Reviews", "Reviews", "acknowledged", "/student/reviews"], ["Reports", "Reports", "disputed", "/student/reports"], ["My profile", "Profile", "tenant", "/student/profile"],
  ["Notifications", "Alerts", "notification", "/student/notifications"], ["Settings", "Settings", "settings", "/student/settings"], ["Help and support", "Help", "documents", "/student/help"],
];

export function StudentNav() {
  const path = usePathname();
  return (
    <>
      <nav aria-label="Student portal" className="hidden w-60 shrink-0 space-y-1 py-10 lg:block">
        {items.map(([label, , icon, href]) =>
          href ? (
            <Link key={label} href={href} aria-current={path === href ? "page" : undefined} className={`flex items-center gap-3 rounded-xl px-2 py-1.5 text-sm font-semibold ${path === href ? "slab mb-2" : "hover:bg-line/50"}`}>
              {path === href ? <IconTile name={icon} size={32} /> : <span className="flex size-8 items-center justify-center"><Icon name={icon} size={22} /></span>}
              {label}
            </Link>
          ) : (
            <span key={label} aria-disabled className="flex items-center gap-3 px-2 py-1.5 text-sm text-muted">
              <span className="flex size-8 items-center justify-center"><Icon name={icon} size={22} /></span>
              <span className="flex-1">{label}</span>
              <span className="well rounded-full px-2 text-xs">Soon</span>
            </span>
          ),
        )}
      </nav>
      <nav aria-label="More student pages" className="order-last flex w-full flex-wrap gap-2 pt-4 lg:hidden">
        {items.slice(5).map(([label, , , href]) => <Link key={label} href={href!} className="slab rounded-lg px-3 py-2 text-xs font-semibold">{label}</Link>)}
      </nav>
      <nav aria-label="Student quick links" className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-5 border-t border-line bg-surface px-1 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden">
        {items.slice(0, 5).map(([label, short, icon, href]) => (
          <Link key={label} href={href!} aria-current={path === href ? "page" : undefined} className={`flex flex-col items-center gap-1 text-[11px] font-semibold ${path === href ? "text-primary" : ""}`}>
            <Icon name={icon} />
            {short}
          </Link>
        ))}
      </nav>
    </>
  );
}
