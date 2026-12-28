"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/components/icons";

const items: [string, string, IconName][] = [["Dashboard", "/student/dashboard", "dashboard"], ["Find hostels", "/hostels", "property"], ["My requests", "/student/requests", "message"]];

export function StudentNav() {
  const path = usePathname();
  return (
    <nav aria-label="Student portal" className="mt-4 flex flex-wrap gap-3">
      {items.map(([label, href, icon]) => (
        <Link key={href} href={href} aria-current={path === href ? "page" : undefined} className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold ${path === href ? "btn-3d" : "slab"}`}>
          <Icon name={icon} size={18} />
          {label}
        </Link>
      ))}
    </nav>
  );
}
