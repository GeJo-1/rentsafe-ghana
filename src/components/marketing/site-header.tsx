"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { sections } from "./sections";

export function SiteHeader() {
  const menu = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState("");

  // Highlight the section that is in the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) setActive(id);
          else setActive((current) => (current === id ? "" : current));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu if the window grows to desktop size.
  useEffect(() => {
    const desktop = matchMedia("(min-width: 64rem)");
    const close = () => desktop.matches && menu.current?.close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  const brand = (
    <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold">
      <Icon name="shared" size={28} className="text-primary" />
      RentSafe
    </Link>
  );

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        {brand}

        <nav aria-label="Main" className="hidden gap-6 lg:flex">
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className="relative py-2 text-sm font-medium text-muted transition after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:text-ink hover:after:scale-x-100 aria-[current]:text-ink aria-[current]:after:scale-x-100"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Link href="/coming-soon" className="text-sm font-semibold hover:text-primary">
            Log in
          </Link>
          <Link href="/coming-soon" className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition active:scale-95">
            Get Started
          </Link>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
          className="rounded-lg border border-line p-2.5 lg:hidden"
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
          <button type="button" aria-label="Close menu" onClick={() => menu.current?.close()} className="rounded-lg border border-line p-2.5">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <nav aria-label="Mobile" className="flex flex-col px-5 py-4">
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => menu.current?.close()}
              className="border-b border-line py-4 font-display text-2xl font-semibold"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex flex-col items-start gap-4 px-5 pb-8">
          <ThemeToggle />
          <Link href="/coming-soon" className="w-full rounded-lg bg-primary py-3 text-center font-semibold text-on-primary">
            Get Started
          </Link>
          <Link href="/coming-soon" className="w-full rounded-lg border border-line py-3 text-center font-semibold">
            Log in
          </Link>
        </div>
      </dialog>
    </header>
  );
}
