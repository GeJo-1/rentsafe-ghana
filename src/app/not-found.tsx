import Link from "next/link";
import { IconTile } from "@/components/icons";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <IconTile name="property" size={84} />
      <h1 className="font-display text-3xl font-bold">We can’t find that page</h1>
      <p className="max-w-sm text-muted">The address may be mistyped, or the page may have moved.</p>
      <Link href="/" className="btn-3d rounded-lg px-5 py-3 font-semibold">Back to home</Link>
    </main>
  );
}
