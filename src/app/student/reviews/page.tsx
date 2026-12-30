import { HostelFrame } from "@/components/hostels/frame";
import { Reviews } from "@/components/student/screens";

export default function Page() {
  return (
    <HostelFrame>
      <h1 className="mt-6 font-display text-4xl font-bold">Reviews</h1>
      <Reviews />
    </HostelFrame>
  );
}
