import { HostelFrame } from "@/components/hostels/frame";
import { RequestList } from "@/components/hostels/requests";

export default function Page() {
  return (
    <HostelFrame>
      <h1 className="mt-6 font-display text-4xl font-bold">My requests</h1>
      <p className="mt-2 text-sm text-muted">Dashed buttons stand in for the hostel operator.</p>
      <RequestList />
    </HostelFrame>
  );
}
