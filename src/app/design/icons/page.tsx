import { Icon, iconNames } from "@/components/icons";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export default function IconsPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-3xl font-bold">RentSafe icons</h1>
        <ThemeToggle />
      </header>
      <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-5">
        {iconNames.map((name) => (
          <li
            key={name}
            className="group flex flex-col items-center gap-3 rounded-xl border border-line bg-surface py-6 transition hover:-translate-y-1 hover:shadow-sheet"
          >
            <Icon name={name} size={40} className="transition group-hover:text-primary" />
            <span className="text-sm capitalize text-muted">{name}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
