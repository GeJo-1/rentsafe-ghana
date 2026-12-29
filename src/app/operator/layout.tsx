import { Suspense, type ReactNode } from "react";
import { OperatorShell } from "@/components/hostels/operator-shell";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <Suspense>
      <OperatorShell>{children}</OperatorShell>
    </Suspense>
  );
}
