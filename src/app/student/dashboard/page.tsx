import { StudentDashboard } from "@/components/hostels/dashboard";
import { HostelFrame } from "@/components/hostels/frame";

export default function Page() {
  return (
    <HostelFrame>
      <h1 className="mt-6 font-display text-4xl font-bold">Student dashboard</h1>
      <StudentDashboard />
    </HostelFrame>
  );
}
