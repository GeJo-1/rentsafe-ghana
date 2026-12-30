import { HostelFrame } from "@/components/hostels/frame";
import { Reports } from "@/components/student/screens";

export default function Page() {
  return (
    <HostelFrame>
      <h1 className="mt-6 font-display text-4xl font-bold">Reports</h1>
      <Reports />
    </HostelFrame>
  );
}
