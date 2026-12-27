"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Icon, IconTile, type IconName } from "@/components/icons";

export type Option<T extends string> = { value: T; icon: IconName; hint?: string };

type Props<T extends string> = { label: string; value: T; options: Option<T>[]; onChange: (value: T) => void };

export function Select<T extends string>({ label, value, options, onChange }: Props<T>) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();
  const chosen = Math.max(0, options.findIndex((o) => o.value === value));

  // A click anywhere else closes the list.
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => !root.current?.contains(event.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  function show() {
    setActive(chosen);
    setOpen(true);
  }

  function pick(index: number) {
    onChange(options[index].value);
    setOpen(false);
    button.current?.focus();
  }

  function onKeyDown(event: KeyboardEvent) {
    const { key } = event;
    if (!open) {
      if (key === "ArrowDown" || key === "ArrowUp") {
        event.preventDefault();
        show();
      }
      return;
    }
    if (key === "Tab") return setOpen(false);
    const last = options.length - 1;
    const letter = options.findIndex((o) => o.value.toLowerCase().startsWith(key.toLowerCase()));
    const next =
      key === "ArrowDown" ? Math.min(active + 1, last) : key === "ArrowUp" ? Math.max(active - 1, 0) : key === "Home" ? 0 : key === "End" ? last : key.length === 1 && letter >= 0 ? letter : null;
    if (next !== null) {
      event.preventDefault();
      setActive(next);
    } else if (key === "Enter" || key === " ") {
      event.preventDefault();
      pick(active);
    } else if (key === "Escape") {
      event.preventDefault();
      setOpen(false);
    }
  }

  return (
    <div ref={root} className="relative text-sm">
      <span id={`${id}-label`} className="font-semibold">{label}</span>
      <button
        ref={button}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className="slab mt-1 flex w-full items-center gap-3 rounded-xl px-2 py-1.5 text-left transition active:translate-y-0.5"
      >
        <IconTile name={options[chosen].icon} size={30} />
        <span className="flex-1 font-semibold">{value}</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden className={`mr-1 transition-transform ${open ? "rotate-180" : ""}`}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <ul id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`} className="slab rise absolute inset-x-0 top-full z-10 mt-3 space-y-1 rounded-2xl rounded-tr-none p-2">
          {options.map((option, index) => (
            <li
              key={option.value}
              id={`${id}-${index}`}
              role="option"
              aria-selected={option.value === value}
              onPointerEnter={() => setActive(index)}
              onClick={() => pick(index)}
              className={`flex cursor-pointer items-center gap-3 rounded-xl px-2 py-2 transition ${index === active ? "well" : ""}`}
            >
              <span className="flex size-8 items-center justify-center">
                <Icon name={option.icon} size={22} />
              </span>
              <span className="flex-1">
                <span className="block font-semibold">{option.value}</span>
                {option.hint && <span className="block text-xs text-muted">{option.hint}</span>}
              </span>
              {option.value === value && <IconTile name="acknowledged" size={24} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
