import { HostelFrame } from "@/components/hostels/frame";
import { Profile } from "@/components/student/screens";

export default function Page() {
  return (
    <HostelFrame>
      <h1 className="mt-6 font-display text-4xl font-bold">My profile</h1>
      <Profile />
    </HostelFrame>
  );
}
