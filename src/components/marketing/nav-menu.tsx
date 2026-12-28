"use client";

import Link from "next/link";
import { useState } from "react";

export function NavMenu({ label, links }: { label: string; links: string[][] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative" onKeyDown={(e) => e.key === "Escape" && setOpen(false)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex items-center gap-1 py-2 text-sm font-medium text-muted hover:text-ink">
        {label}
        <span aria-hidden className={`transition-transform ${open ? "rotate-180" : ""}`}>▾</span>
      </button>
      {open && (
        <ul className="slab rise absolute left-0 top-full z-30 mt-3 w-56 rounded-2xl rounded-tr-none p-2">
          {links.map(([name, href]) => (
            <li key={href}>
              <Link href={href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2 text-sm font-semibold hover:bg-line">{name}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
