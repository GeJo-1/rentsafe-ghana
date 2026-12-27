import Link from "next/link";
import { AuthShell } from "@/components/auth/shell";

export default function Page() {
  return (
    <AuthShell title="Reset your password" icon="security">
      <p className="text-muted">This page will open from a secure email link once real accounts exist. No password can be set today.</p>
      <Link href="/login" className="btn-3d mt-6 inline-block rounded-lg px-5 py-3 font-semibold">Back to sign in</Link>
    </AuthShell>
  );
}
