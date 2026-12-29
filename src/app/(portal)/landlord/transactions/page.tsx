"use client";

import { History } from "@/components/payments/pay";

export default function Page() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mt-4 font-display text-3xl font-bold">Incoming payments</h1>
      <History mine={(t) => t.recipient === "Ama Owusu"} />
    </div>
  );
}
