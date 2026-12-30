import { HostelFrame } from "@/components/hostels/frame";
import { Settings } from "@/components/student/screens";

export default function Page() {
  return (
    <HostelFrame>
      <h1 className="mt-6 font-display text-4xl font-bold">Settings</h1>
      <Settings />
    </HostelFrame>
  );
}
