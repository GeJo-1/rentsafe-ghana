// Set this to true if your logo is only a symbol and needs the word "RentSafe" beside it.
const SHOW_NAME = false;

// The white plate keeps a dark logo readable on the dark theme.
export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2 font-display text-xl font-bold">
      <span className="flex rounded-xl bg-white p-1 shadow-[0_3px_0_var(--edge)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/rentsafe-logo.png" alt={SHOW_NAME ? "" : "RentSafe"} className={`h-9 w-auto object-contain ${compact ? "max-w-12" : "max-w-40"}`} />
      </span>
      {SHOW_NAME && <span className={compact ? "sr-only" : ""}>RentSafe</span>}
    </span>
  );
}
