"use client";

import Link from "next/link";
import { AuthShell } from "@/components/auth/shell";
import { ResetDemo } from "@/components/demo/reset";
import { IconTile, type IconName } from "@/components/icons";
import { tenantSession } from "@/components/tenant/session";
import { useDatabase } from "@/lib/data/store";

type Account = { key: string; name: string; role: string; icon: IconName; href: string; tenant?: string };

export default function Login() {
  const tenants = useDatabase().people.filter((p) => p.role === "tenant" && p.contact);
  const accounts: Account[] = [
    { key: "ama", name: "Ama Owusu", role: "Landlord", icon: "landlord", href: "/landlord/dashboard" },
    ...tenants.map((p) => ({ key: p.id, name: p.name, role: "Tenant", icon: "tenant" as const, href: "/tenant/dashboard", tenant: p.id })),
    { key: "yaw", name: "Yaw Asante", role: "Property manager", icon: "manager", href: "/manager/dashboard" },
    { key: "student", name: "Demo student", role: "Student", icon: "unit", href: "/student/dashboard" },
    { key: "operator", name: "Demo operator", role: "Hostel operator", icon: "property", href: "/operator/dashboard" },
  ];

  return (
    <AuthShell title="Sign in">
      <p className="text-sm text-muted">Choose a demo account.</p>
      <ul className="mt-4 space-y-4">
        {accounts.map((a) => (
          <li key={a.key}>
            <Link href={a.href} onClick={() => a.tenant && tenantSession.save(a.tenant)} className="group slab flex items-center gap-4 rounded-2xl p-4 transition hover:-translate-y-1">
              <IconTile name={a.icon} size={46} />
              <span>
                <span className="block font-semibold">{a.name}</span>
                <span className="block text-sm text-muted">{a.role}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-6 flex justify-between text-sm font-semibold text-primary">
        <Link href="/register" className="underline">Create an account</Link>
        <Link href="/forgot-password" className="underline">Forgot password?</Link>
      </p>
      <div className="mt-6 border-t border-line pt-5">
        <ResetDemo />
      </div>
    </AuthShell>
  );
}
