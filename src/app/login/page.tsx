import Link from "next/link";
import { AuthShell } from "@/components/auth/shell";
import { IconTile, type IconName } from "@/components/icons";

const accounts: [name: string, role: string, icon: IconName, href: string][] = [
  ["Ama Owusu", "Landlord", "landlord", "/landlord/dashboard"],
  ["Kofi Boateng", "Tenant", "tenant", "/tenant/dashboard"],
  ["Yaw Asante", "Property manager", "manager", "/manager/dashboard"],
];

export default function Login() {
  return (
    <AuthShell title="Sign in to the demo" icon="security">
      <p className="mb-5 text-sm text-muted">Pick a sample account. No password is needed because nothing here is real.</p>
      <ul className="space-y-4">
        {accounts.map(([name, role, icon, href]) => (
          <li key={name}>
            <Link href={href} className="group slab flex items-center gap-4 rounded-2xl p-4 transition hover:-translate-y-1">
              <IconTile name={icon} size={44} />
              <span>
                <span className="block font-semibold">{name}</span>
                <span className="block text-sm text-muted">{role}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm">
        <Link href="/register" className="font-semibold text-primary underline">Create an account</Link>
        {" · "}
        <Link href="/forgot-password" className="text-muted underline">Forgot password</Link>
      </p>
    </AuthShell>
  );
}
