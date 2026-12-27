"use client";

import Link from "next/link";
import { useState } from "react";
import { AuthShell } from "@/components/auth/shell";
import { BlockPicker } from "@/components/ui/block-picker";

export default function Register() {
  const [role, setRole] = useState<"Landlord" | "Tenant" | "Manager">("Tenant");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; agreed?: string }>({});
  const [done, setDone] = useState(false);

  if (done)
    return (
      <AuthShell title="That’s the sign-up flow" icon="acknowledged">
        <p role="status" className="text-muted">
          No account was created, and nothing was saved or sent. You can look around as a sample {role.toLowerCase()}.
        </p>
        <Link href={`/${role.toLowerCase()}/dashboard`} className="btn-3d mt-6 inline-block rounded-lg px-5 py-3 font-semibold">
          Open the {role.toLowerCase()} demo
        </Link>
      </AuthShell>
    );

  return (
    <AuthShell title="Create an account" icon="tenant">
      <p className="well mb-5 rounded-xl border-2 border-warn p-3 text-sm font-semibold text-warn">Simulation. Please use made-up details.</p>
      <form
        noValidate
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          const found = {
            name: name.trim() ? undefined : "Enter a name.",
            email: /^\S+@\S+\.\S+$/.test(email) ? undefined : "Enter an email like name@example.com.",
            agreed: agreed ? undefined : "Tick the box to continue.",
          };
          setErrors(found);
          if (!found.name && !found.email && !found.agreed) setDone(true);
        }}
      >
        <BlockPicker label="I am a" value={role} options={["Landlord", "Tenant", "Manager"]} onChange={setRole} />
        <label className="block text-sm font-semibold">
          Full name
          <input className="field" value={name} aria-invalid={!!errors.name} onChange={(e) => setName(e.target.value)} />
          <span role="alert" className="text-danger">{errors.name}</span>
        </label>
        <label className="block text-sm font-semibold">
          Email
          <input type="email" className="field" placeholder="name@example.com" value={email} aria-invalid={!!errors.email} onChange={(e) => setEmail(e.target.value)} />
          <span role="alert" className="text-danger">{errors.email}</span>
        </label>
        <label className="flex cursor-pointer items-center gap-3 text-sm font-semibold">
          <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="peer sr-only" />
          <span aria-hidden className={`flex size-7 shrink-0 items-center justify-center rounded-lg peer-focus-visible:outline-2 peer-focus-visible:outline-primary ${agreed ? "btn-3d" : "well border border-line"}`}>
            {agreed && "✓"}
          </span>
          I understand this is a prototype
        </label>
        <p role="alert" className="text-sm font-semibold text-danger">{errors.agreed}</p>
        <button className="btn-3d w-full rounded-lg py-3 font-semibold">Continue</button>
      </form>
      <p className="mt-5 text-sm">
        <Link href="/login" className="font-semibold text-primary underline">Sign in instead</Link>
      </p>
    </AuthShell>
  );
}
