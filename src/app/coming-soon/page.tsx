import Link from "next/link";
import { Icon } from "@/components/icons";

export default function ComingSoon() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <Icon name="agreement" size={56} className="text-primary" />
      <h1 className="font-display text-3xl font-bold">This page is not built yet</h1>
      <p className="max-w-sm text-muted">Accounts arrive in a later step of the RentSafe prototype.</p>
      <Link href="/" className="rounded-lg bg-primary px-5 py-3 font-semibold text-on-primary">
        Back to home
      </Link>
    </main>
  );
}
