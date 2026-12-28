import { HostelFrame } from "@/components/hostels/frame";
import { Search } from "@/components/hostels/search";

export default function Hostels() {
  return (
    <HostelFrame>
      <h1 className="mt-6 font-display text-4xl font-bold">Find a hostel</h1>
      <Search />
    </HostelFrame>
  );
}
