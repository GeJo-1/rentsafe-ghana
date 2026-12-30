import Link from "next/link";
import { IconTile } from "@/components/icons";
import { audiences } from "./audience-data";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function AudiencePage({ href }: { href: string }) {
  const page = audiences.find((a) => a.href === href)!;
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-5 py-14">
        <div className="flex flex-col items-start gap-6">
          <IconTile name={page.icon} size={88} />
          <h1 className="font-display text-4xl font-bold sm:text-6xl">{page.name}</h1>
          <p className="max-w-xl text-lg text-muted">{page.summary}</p>
          {page.note && <p className="well rounded-xl border-2 border-warn px-4 py-3 text-sm font-semibold text-warn">{page.note}</p>}
          <Link href={page.action[1]} className="btn-3d rounded-xl px-6 py-3.5 font-semibold">{page.action[0]}</Link>
          <div className="flex flex-wrap gap-5 text-sm font-semibold text-primary">
            <Link href="/register" className="underline">Create an account</Link>
            <Link href="/rights" className="underline">Rights and responsibilities</Link>
          </div>
        </div>
        <ol className="mt-14 grid gap-6 sm:grid-cols-2">
          {page.points.map((point, i) => (
            <li key={point} className="slab rise flex items-center gap-5 rounded-2xl p-6">
              <span aria-hidden className="font-display text-4xl font-bold text-primary">{i + 1}</span>
              <span className="font-semibold">{point}</span>
            </li>
          ))}
        </ol>
        {page.href !== "/rental-support" && (
          <p className="well mt-8 rounded-2xl p-4 text-sm"><strong>Payments:</strong> simulated in the demo, with sample receipts. Live online payments are upcoming.</p>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
