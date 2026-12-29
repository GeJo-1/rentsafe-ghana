import { Find } from "@/components/homes/find";
import { HomeFrame } from "@/components/homes/frame";

export default function Page() {
  return (
    <HomeFrame>
      <h1 className="mt-6 font-display text-4xl font-bold">Find a Home</h1>
      <Find />
    </HomeFrame>
  );
}
