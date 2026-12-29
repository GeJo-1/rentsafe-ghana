"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { IconTile } from "@/components/icons";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { audiences } from "./audience-data";
import { NavMenu } from "./nav-menu";

export function SiteHeader() {
  const menu = useRef<HTMLDialogElement>(null);
  const path = usePathname();
  const people = audiences.slice(0, 5).map((x) => [x.short, x.href]);
  const others = [["Find a Home", "/find-a-home"], ["Support", "/rental-support"], ["Rights", "/rights"], ["About", "/about"], ["Partnerships", "/partnerships"]];
  const links = [...people, ...others];

  // Close the mobile menu if the window grows to desktop size.
  useEffect(() => {
    const desktop = matchMedia("(min-width: 80rem)");
    const close = () => desktop.matches && menu.current?.close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  const brand = (
    <Link href="/" className="flex items-center gap-3 font-display text-xl font-bold">
      <IconTile name="shared" size={34} />
      RentSafe
    </Link>
  );

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/85 shadow-[0_8px_24px_-18px_rgb(0_0_0/0.5)] backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        {brand}

        <nav aria-label="Main" className="hidden gap-5 whitespace-nowrap xl:flex">
          <NavMenu label="Who it’s for" links={people} />
          {others.map(([label, href]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined} className="border-b-2 border-transparent py-2 text-sm font-medium text-muted hover:text-ink aria-[current]:border-primary aria-[current]:text-ink">
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <ThemeToggle />
          <Link href="/login" className="text-sm font-semibold hover:text-primary">
            Sign In
          </Link>
          <Link href="/register" className="btn-3d rounded-lg px-4 py-2 text-sm font-semibold">
            Get Started
          </Link>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
          className="slab rounded-lg p-2.5 xl:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden>
            <path d="M4 7h16M4 12h16M10 17h10" />
          </svg>
        </button>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-bg p-0 text-ink transition duration-300 starting:open:translate-y-3 starting:open:opacity-0"
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-5">
          {brand}
          <button type="button" aria-label="Close menu" onClick={() => menu.current?.close()} className="slab rounded-lg p-2.5">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <nav aria-label="Mobile" className="flex flex-col px-5 py-4">
          {[["Home", "/"], ...links].map(([label, href]) => (
            <Link key={href} href={href} onClick={() => menu.current?.close()} className="border-b border-line py-3 font-display text-xl font-semibold">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col items-start gap-4 px-5 pb-8">
          <ThemeToggle />
          <Link href="/register" className="w-full btn-3d rounded-lg py-3 text-center font-semibold">
            Get Started
          </Link>
          <Link href="/login" className="w-full rounded-lg border border-line py-3 text-center font-semibold">
            Sign In
          </Link>
        </div>
      </dialog>
    </header>
  );
}
