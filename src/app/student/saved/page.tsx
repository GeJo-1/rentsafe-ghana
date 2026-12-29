import { HostelFrame } from "@/components/hostels/frame";
import { Search } from "@/components/hostels/search";

export default function Page() {
  return (
    <HostelFrame>
      <h1 className="mt-6 font-display text-4xl font-bold">Saved hostels</h1>
      <Search savedOnly />
    </HostelFrame>
  );
}
