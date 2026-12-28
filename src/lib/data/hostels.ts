// Entirely fictional listings for the prototype. Prices are GH₵ per bed for an academic year.
export type Hostel = { id: string; name: string; campus: "UG" | "KNUST" | "UCC" | "UPSA"; area: string; km: number; price: number; extra: string; room: "Single" | "2 in a room" | "4 in a room"; spaces: number; facilities: string[]; updated: string; rooms?: import("../domain/requests").RoomType[] };

export const hostels: Hostel[] = [
  { id: "sample-akwaaba", name: "Akwaaba Lodge", campus: "UG", area: "Bawaleshie", km: 1.8, price: 6500, extra: "Electricity is billed separately", room: "2 in a room", spaces: 8, facilities: ["Wi-Fi", "Water tank", "Kitchen", "Security guard"], updated: "2026-12-20" },
  { id: "sample-palm", name: "Palm View Hostel", campus: "UG", area: "East Legon", km: 3.4, price: 9800, extra: "Refundable deposit of GH₵ 500", room: "Single", spaces: 2, facilities: ["Wi-Fi", "Generator", "Water tank", "Parking", "Study room"], updated: "2026-12-02" },
  { id: "sample-ayeduase", name: "Golden Stool Court", campus: "KNUST", area: "Ayeduase", km: 0.9, price: 4200, extra: "Water and power included", room: "4 in a room", spaces: 14, facilities: ["Water tank", "Kitchen", "Study room"], updated: "2026-12-18" },
  { id: "sample-kotei", name: "Kotei Heights", campus: "KNUST", area: "Kotei", km: 2.1, price: 6000, extra: "Booking fee of GH₵ 100", room: "2 in a room", spaces: 0, facilities: ["Wi-Fi", "Generator", "Security guard", "Laundry"], updated: "2026-11-15" },
  { id: "sample-amamoma", name: "Ocean Breeze Hall", campus: "UCC", area: "Amamoma", km: 0.6, price: 3800, extra: "Electricity is billed separately", room: "4 in a room", spaces: 6, facilities: ["Water tank", "Security guard"], updated: "2026-12-10" },
  { id: "sample-madina", name: "Scholars’ Rest", campus: "UPSA", area: "Madina", km: 1.2, price: 7200, extra: "Water and power included", room: "2 in a room", spaces: 4, facilities: ["Wi-Fi", "Water tank", "Kitchen", "Laundry"], updated: "2026-12-22" },
];
