import Link from "next/link";
import { IconTile } from "@/components/icons";

export default function ComingSoon() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <IconTile name="agreement" size={84} />
      <h1 className="font-display text-3xl font-bold">This page is not built yet</h1>
      <p className="max-w-sm text-muted">It arrives in a later step of the RentSafe prototype.</p>
      <div className="mt-2 flex flex-wrap justify-center gap-4">
        <Link href="/landlord/dashboard" className="btn-3d rounded-lg px-5 py-3 font-semibold">
          Open the demo
        </Link>
        <Link href="/" className="slab rounded-lg px-5 py-3 font-semibold">
          Back to home
        </Link>
      </div>
    </main>
  );
}
