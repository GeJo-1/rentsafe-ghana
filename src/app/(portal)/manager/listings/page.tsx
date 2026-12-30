import { MyListings } from "@/components/homes/my-listings";

export default function Page() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-display text-3xl font-bold">Listings</h1>
      <MyListings by="Yaw Asante" />
    </div>
  );
}
