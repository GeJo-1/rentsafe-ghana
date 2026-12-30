import { HostelFrame } from "@/components/hostels/frame";
import { Help } from "@/components/student/screens";

export default function Page() {
  return (
    <HostelFrame>
      <h1 className="mt-6 font-display text-4xl font-bold">Help and support</h1>
      <Help />
    </HostelFrame>
  );
}
