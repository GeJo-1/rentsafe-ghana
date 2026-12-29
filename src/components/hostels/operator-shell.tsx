"use client";

import { Logo } from "@/components/brand/logo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Icon, IconTile, type IconName } from "@/components/icons";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const items: [string, string, IconName, string][] = [
  ["Overview", "Home", "dashboard", "/operator/dashboard"], ["Requests", "Requests", "message", "/operator/requests"],
  ["Hostels and rooms", "Hostels", "property", "/operator/hostels"], ["Photos and video", "Photos", "inspection", "/operator/media"], ["Payments", "Payments", "payment", "/operator/payments"],
];

export function OperatorShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  return (
    <div data-portal="operator" className="flex min-h-screen">
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 space-y-2 border-r border-line bg-surface p-3 lg:block">
        <Link href="/" className="mb-6 flex items-center gap-3 px-1 font-display text-xl font-bold"><Logo /></Link>
        {items.map(([label, , icon, href]) => (
          <Link key={href} href={href} aria-current={path === href ? "page" : undefined} className={`flex items-center gap-3 rounded-xl px-2 py-2 text-sm font-semibold ${path === href ? "slab" : "hover:bg-line/50"}`}>
            {path === href ? <IconTile name={icon} size={30} /> : <Icon name={icon} />}
            {label}
          </Link>
        ))}
      </aside>
      <div className="min-w-0 flex-1 pb-24 lg:pb-0">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3">
          <div className="flex items-center gap-3">
            <p className="font-display font-bold text-primary">Hostel operator portal</p>
            <Link href="/login" className="slab rounded-lg px-3 py-1.5 text-xs font-semibold">Switch account</Link>
          </div>
          <ThemeToggle />
        </header>
        <main className="mx-auto max-w-4xl px-5 py-8">
          <p className="rounded-xl border-2 border-warn p-3 text-sm font-semibold text-warn">Demo over invented hostels. There is no sign-in or real security.</p>
          {children}
        </main>
      </div>
      <nav aria-label="Operator" className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-5 border-t border-line bg-surface pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden">
        {items.map(([, short, icon, href]) => (
          <Link key={href} href={href} aria-current={path === href ? "page" : undefined} className={`flex flex-col items-center gap-1 text-[11px] font-semibold ${path === href ? "text-primary" : ""}`}><Icon name={icon} />{short}</Link>
        ))}
      </nav>
    </div>
  );
}
