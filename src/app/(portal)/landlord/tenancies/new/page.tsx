import { Suspense } from "react";
import { NewTenancyForm } from "./form";

export default function NewTenancyPage() {
  return (
    <div className="mx-auto max-w-xl">
      <h1 className="mb-6 font-display text-3xl font-bold">New tenancy</h1>
      <Suspense fallback={<p className="text-muted">Opening form…</p>}>
        <NewTenancyForm />
      </Suspense>
    </div>
  );
}
