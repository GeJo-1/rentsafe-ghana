import Link from "next/link";
import { AuthShell } from "@/components/auth/shell";

export default function Page() {
  return (
    <AuthShell title="Forgot your password?" icon="security">
      <p className="text-muted">Password reset is not connected. The demo accounts have no passwords, so there is nothing to recover.</p>
      <Link href="/login" className="btn-3d mt-6 inline-block rounded-lg px-5 py-3 font-semibold">Back to sign in</Link>
    </AuthShell>
  );
}
