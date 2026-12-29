import { HostelFrame } from "@/components/hostels/frame";
import { StudentPayments } from "@/components/payments/student";

export default function Page() {
  return (
    <HostelFrame>
      <h1 className="mt-6 font-display text-4xl font-bold">Payments and receipts</h1>
      <StudentPayments />
    </HostelFrame>
  );
}
