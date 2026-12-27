import Link from "next/link";
import type { ReactNode } from "react";
import { IconTile, type IconName } from "@/components/icons";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function AuthShell({ title, icon, children }: { title: string; icon: IconName; children: ReactNode }) {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-5 py-10">
      <div className="mb-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 font-display text-xl font-bold">
          <IconTile name="shared" size={34} /> RentSafe
        </Link>
        <ThemeToggle />
      </div>
      <div className="slab rise rounded-3xl rounded-tr-none p-7">
        <IconTile name={icon} size={60} />
        <h1 className="mb-5 mt-5 font-display text-3xl font-bold">{title}</h1>
        {children}
      </div>
    </main>
  );
}
