"use client";

import Link from "next/link";
import { useState } from "react";
import { AuthShell } from "@/components/auth/shell";

export default function Reset() {
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");
  const [result, setResult] = useState("");
  const done = result === "done";

  return (
    <AuthShell title="Reset password">
      {done ? (
        <p>Reset simulated. Nothing was changed or saved. <Link href="/login" className="font-semibold text-primary underline">Back to sign in</Link></p>
      ) : (
        <form
          noValidate
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (first.length < 8) return setResult("Use at least 8 characters.");
            if (first !== second) return setResult("The two entries do not match.");
            setFirst("");
            setSecond("");
            setResult("done");
          }}
        >
          <label className="block text-sm font-semibold">Made-up new password<input type="password" autoComplete="off" value={first} onChange={(e) => setFirst(e.target.value)} className="field" /></label>
          <label className="block text-sm font-semibold">Type it again<input type="password" autoComplete="off" value={second} onChange={(e) => setSecond(e.target.value)} className="field" /></label>
          <p role="alert" className="text-sm font-semibold text-danger">{result}</p>
          <button className="btn-3d w-full rounded-lg py-3 text-sm font-semibold">Simulate reset</button>
        </form>
      )}
    </AuthShell>
  );
}
