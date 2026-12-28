"use client";

import Link from "next/link";
import { useState } from "react";
import { AuthShell, validEmail } from "@/components/auth/shell";

export default function Forgot() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<"" | "bad" | "sent">("");

  return (
    <AuthShell title="Forgot password">
      <form noValidate className="space-y-4" onSubmit={(e) => { e.preventDefault(); setMessage(validEmail(email) ? "sent" : "bad"); }}>
        <label className="block text-sm font-semibold">Email<input type="email" autoComplete="off" value={email} onChange={(e) => setEmail(e.target.value)} className="field" /></label>
        <button className="btn-3d w-full rounded-lg py-3 text-sm font-semibold">Simulate reset email</button>
      </form>
      <p role="status" className="mt-4 text-sm font-semibold">
        {message === "bad" && <span className="text-danger">Enter an email address like name@example.com.</span>}
        {message === "sent" && (
          <>
            No email was sent. <Link href="/reset-password" className="text-primary underline">Continue to the reset screen</Link>
          </>
        )}
      </p>
    </AuthShell>
  );
}
