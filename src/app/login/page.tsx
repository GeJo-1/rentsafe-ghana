"use client";

import { tenantSession } from "@/components/tenant/session";
import Link from "next/link";
import { AuthShell } from "@/components/auth/shell";
import { IconTile, type IconName } from "@/components/icons";

const accounts: [string, string, IconName, string][] = [
  ["Ama Owusu", "Landlord", "landlord", "/landlord/dashboard"],
  ["Kofi Boateng", "Tenant", "tenant", "/tenant/dashboard"],
  ["Yaw Asante", "Property manager", "manager", "/manager/dashboard"],
  ["Demo student", "Student", "unit", "/student/dashboard"],
  ["Demo operator", "Hostel operator", "property", "/operator/dashboard"],
];

export default function Login() {
  return (
    <AuthShell title="Sign in">
      <p className="text-sm text-muted">Choose a demo account.</p>
      <ul className="mt-4 space-y-4">
        {accounts.map(([name, role, icon, href]) => (
          <li key={href}>
            <Link href={href} onClick={name === "Kofi Boateng" ? () => tenantSession.save("kofi") : undefined} className="group slab flex items-center gap-4 rounded-2xl p-4 transition hover:-translate-y-1">
              <IconTile name={icon} size={46} />
              <span>
                <span className="block font-semibold">{name}</span>
                <span className="block text-sm text-muted">{role}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-6 flex justify-between text-sm font-semibold text-primary">
        <Link href="/register" className="underline">Create an account</Link>
        <Link href="/forgot-password" className="underline">Forgot password?</Link>
      </p>
    </AuthShell>
  );
}
