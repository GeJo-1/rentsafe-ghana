"use client";

import { useEffect, useSyncExternalStore } from "react";

const options = ["light", "dark", "system"] as const;
type Theme = (typeof options)[number];

const listeners = new Set<() => void>();
let choice: Theme | null = null;

function read(): Theme {
  if (!choice) {
    try {
      choice = (localStorage.getItem("rs-theme") as Theme) || "system";
    } catch {
      choice = "system";
    }
  }
  return choice;
}

function apply(theme: Theme) {
  const dark =
    theme === "dark" ||
    (theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

function choose(theme: Theme) {
  choice = theme;
  try {
    localStorage.setItem("rs-theme", theme);
  } catch {}
  apply(theme);
  listeners.forEach((update) => update());
}

function subscribe(update: () => void) {
  listeners.add(update);
  return () => {
    listeners.delete(update);
  };
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, read, () => "system" as Theme);

  // Follow the computer's setting while "system" is selected.
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: dark)");
    const sync = () => apply(read());
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return (
    <div role="group" aria-label="Colour theme" className="inline-flex rounded-full border border-line bg-surface p-1">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={theme === option}
          onClick={() => choose(option)}
          className={`rounded-full px-3 py-1.5 text-sm font-medium capitalize transition active:scale-95 ${
            theme === option ? "bg-primary text-on-primary" : "text-muted hover:text-ink"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
