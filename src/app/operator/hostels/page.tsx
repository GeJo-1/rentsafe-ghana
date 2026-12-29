import { OperatorDashboard } from "@/components/hostels/operator";

export default function Page() {
  return (
    <>
      <h1 className="mt-6 font-display text-4xl font-bold">Hostels and rooms</h1>
      <OperatorDashboard section="listings" />
    </>
  );
}
