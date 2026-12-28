"use client";

import Link from "next/link";
import { useState } from "react";
import { AuthShell, validEmail } from "@/components/auth/shell";
import { Select } from "@/components/ui/select";

const homes = { Tenant: "/tenant/dashboard", Landlord: "/landlord/dashboard", "Property manager": "/manager/dashboard", Student: "/students", "Hostel operator": "/operator/dashboard" };
type Role = keyof typeof homes;

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("Tenant");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  if (done)
    return (
      <AuthShell title="Registration simulated">
        <p>
          Thank you, {name.trim()}. No account was made. {role === "Student" ? "The student portal is not built yet." : "The demo shows a sample person, not your details."}
        </p>
        <Link href={homes[role]} className="btn-3d mt-6 inline-block rounded-lg px-5 py-3 text-sm font-semibold">
          {role === "Student" ? "See what is planned" : `Open the ${role.toLowerCase()} demo`}
        </Link>
      </AuthShell>
    );

  return (
    <AuthShell title="Create an account">
      <form
        noValidate
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim()) return setError("Enter your name.");
          if (!validEmail(email)) return setError("Enter an email address like name@example.com.");
          setDone(true);
        }}
      >
        <label className="block text-sm font-semibold">Name<input autoComplete="off" value={name} onChange={(e) => setName(e.target.value)} className="field" /></label>
        <label className="block text-sm font-semibold">Email<input type="email" autoComplete="off" value={email} onChange={(e) => setEmail(e.target.value)} className="field" /></label>
        <Select
          label="I am a"
          value={role}
          onChange={setRole}
          options={[
            { value: "Tenant", icon: "tenant" },
            { value: "Landlord", icon: "landlord" },
            { value: "Property manager", icon: "manager" },
            { value: "Student", icon: "unit" },
            { value: "Hostel operator", icon: "property" },
          ]}
        />
        <p role="alert" className="text-sm font-semibold text-danger">{error}</p>
        <button className="btn-3d w-full rounded-lg py-3 text-sm font-semibold">Simulate registration</button>
      </form>
    </AuthShell>
  );
}
