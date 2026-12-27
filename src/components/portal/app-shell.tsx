"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useSyncExternalStore, type ReactNode } from "react";
import { Icon, IconTile } from "@/components/icons";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useDatabase } from "@/lib/data/store";
import type { Role } from "@/lib/domain/types";
import { demoUser, nav, type NavItem } from "./nav";

// Remembers whether the sidebar is folded.
const listeners = new Set<() => void>();
let folded: boolean | null = null;
function readFolded() {
  if (folded === null) {
    try {
      folded = localStorage.getItem("rs-folded") === "1";
    } catch {
      folded = false;
    }
  }
  return folded;
}
function toggleFolded() {
  folded = !readFolded();
  try {
    localStorage.setItem("rs-folded", folded ? "1" : "0");
  } catch {}
  listeners.forEach((update) => update());
}
function subscribe(update: () => void) {
  listeners.add(update);
  return () => {
    listeners.delete(update);
  };
}

function Item({ item, path, compact, onPick }: { item: NavItem; path: string; compact?: boolean; onPick?: () => void }) {
  const active = item.href === path || (item.label === "Tenancies" && path.startsWith("/landlord/tenancies"));
  const inner = (
    <>
      {active ? <IconTile name={item.icon} size={32} /> : <span className="flex size-8 shrink-0 items-center justify-center"><Icon name={item.icon} size={22} /></span>}
      <span className={compact ? "sr-only" : "flex-1"}>{item.label}</span>
      {!item.href && !compact && <span className="well rounded-full px-2 py-0.5 text-xs text-muted">Soon</span>}
    </>
  );
  const shape = `flex items-center gap-3 rounded-xl px-2 py-1.5 text-sm font-medium ${compact ? "justify-center" : ""}`;
  return item.href ? (
    <Link href={item.href} onClick={onPick} aria-current={active ? "page" : undefined} title={item.label} className={`${shape} transition ${active ? "slab mb-1.5 font-semibold" : "hover:bg-line/50"}`}>
      {inner}
    </Link>
  ) : (
    <span aria-disabled title={`${item.label}: not built yet`} className={`${shape} text-muted`}>
      {inner}
    </span>
  );
}

function RoleSwitch({ role }: { role: Role }) {
  return (
    <nav aria-label="Demo role" className="well inline-flex rounded-full border border-line p-1">
      {(Object.keys(nav) as Role[]).map((option) => (
        <Link key={option} href={`/${option}/dashboard`} aria-current={option === role ? "true" : undefined} className={`rounded-full px-3 py-1.5 text-sm font-medium capitalize ${option === role ? "btn-3d" : "text-muted"}`}>
          {option}
        </Link>
      ))}
    </nav>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const role = (path.split("/")[1] in nav ? path.split("/")[1] : "landlord") as Role;
  const compact = useSyncExternalStore(subscribe, readFolded, () => false);
  const person = useDatabase().people.find((p) => p.id === demoUser[role]);
  const more = useRef<HTMLDialogElement>(null);
  const items = nav[role];
  const quick = ["Dashboard", role === "tenant" ? "Tenancy" : "Tenancies", "Payments", "Maintenance"].map((label) => items.find((i) => i.label === label)!);

  const brand = (
    <Link href="/" className="flex items-center gap-3 font-display text-xl font-bold">
      <IconTile name="shared" size={34} />
      <span className={compact ? "lg:sr-only" : ""}>RentSafe</span>
    </Link>
  );

  return (
    <div className="flex min-h-screen">
      <aside className={`sticky top-0 hidden h-screen shrink-0 flex-col border-r border-line bg-surface transition-[width] duration-300 lg:flex ${compact ? "w-20" : "w-64"}`}>
        <div className="flex h-16 items-center justify-center px-3">{brand}</div>
        <nav aria-label="Portal" className="flex-1 space-y-0.5 overflow-y-auto px-3 py-3">
          {items.map((item) => (
            <Item key={item.label} item={item} path={path} compact={compact} />
          ))}
        </nav>
        <button type="button" onClick={toggleFolded} aria-expanded={!compact} className="border-t border-line py-3 text-sm font-semibold text-muted hover:text-ink">
          {compact ? "»" : "« Collapse"}
          {compact && <span className="sr-only">Expand sidebar</span>}
        </button>
      </aside>

      <div className="min-w-0 flex-1 pb-24 lg:pb-0">
        <header className="sticky top-0 z-20 flex min-h-16 flex-wrap items-center justify-between gap-3 border-b border-line bg-bg/85 px-5 py-2 backdrop-blur">
          <div className="lg:hidden">{brand}</div>
          <RoleSwitch role={role} />
          <p className="hidden text-sm text-muted md:block">
            Demo view: <span className="font-semibold text-ink">{person?.name}</span>
          </p>
          <div className="hidden lg:block">
            <ThemeToggle />
          </div>
        </header>
        <main key={path} className="rise mx-auto max-w-6xl px-5 py-8">
          {children}
        </main>
      </div>

      <nav aria-label="Quick links" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-line bg-surface px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden">
        {quick.map((item) => {
          const inner = (
            <>
              <Icon name={item.icon} />
              {item.label}
            </>
          );
          const shape = "flex flex-col items-center gap-1 text-[11px] font-medium";
          return item.href ? (
            <Link key={item.label} href={item.href} aria-current={item.href === path ? "page" : undefined} className={`${shape} ${item.href === path ? "text-primary" : ""}`}>
              {inner}
            </Link>
          ) : (
            <span key={item.label} aria-disabled className={`${shape} text-muted opacity-60`}>
              {inner}
            </span>
          );
        })}
        <button type="button" onClick={() => more.current?.showModal()} aria-haspopup="dialog" className="flex flex-col items-center gap-1 text-[11px] font-medium">
          <Icon name="settings" />
          More
        </button>
      </nav>

      <dialog ref={more} aria-label="All sections" className="mb-0 mt-auto max-h-[85dvh] w-full max-w-none overflow-y-auto rounded-t-3xl border-t border-line bg-bg p-5 text-ink backdrop:bg-black/50">
        <div className="mb-4 flex items-center justify-between gap-3">
          <ThemeToggle />
          <button type="button" onClick={() => more.current?.close()} className="slab rounded-lg px-4 py-2 text-sm font-semibold">
            Close
          </button>
        </div>
        <div className="grid gap-1 sm:grid-cols-2">
          {items.map((item) => (
            <Item key={item.label} item={item} path={path} onPick={() => more.current?.close()} />
          ))}
        </div>
      </dialog>
    </div>
  );
}
