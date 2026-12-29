// Invented listings. Rent is GH₵ a month.
export type Home = { id: string; title: string; type: "Single room" | "Chamber and hall" | "Studio" | "Apartment" | "House"; region: string; area: string; beds: number; baths: number; rent: number; advance: number; deposit: number; charges: string; furnished: boolean; parking: boolean; available: string; by: string; updated: string };

const home = (id: string, title: string, type: Home["type"], region: string, area: string, beds: number, baths: number, rent: number, furnished: boolean, parking: boolean, available: string, by = "Ama Owusu"): Home =>
  ({ id, title, type, region, area, beds, baths, rent, advance: 6, deposit: rent, charges: "Electricity and water billed separately", furnished, parking, available, by, updated: "2026-12-20" });

export const homes: Home[] = [
  home("h1", "Bright single room", "Single room", "Greater Accra", "Madina, Accra", 1, 1, 450, false, false, "Available now"),
  home("h2", "Chamber and hall with porch", "Chamber and hall", "Greater Accra", "Dansoman, Accra", 1, 1, 800, false, false, "Available now"),
  home("h3", "Furnished studio", "Studio", "Greater Accra", "Osu, Accra", 1, 1, 2200, true, false, "From 1 Feb 2027"),
  home("h4", "Two-bedroom apartment", "Apartment", "Greater Accra", "East Legon, Accra", 2, 2, 3500, false, true, "Available now"),
  home("h5", "Three-bedroom house", "House", "Ashanti", "Ahodwo, Kumasi", 3, 2, 2800, false, true, "From 1 Mar 2027", "Sample agent"),
  home("h6", "One-bedroom apartment", "Apartment", "Western", "Anaji, Takoradi", 1, 1, 1100, false, true, "Available now", "Sample agent"),
  home("h7", "Compound house room", "Single room", "Central", "Pedu, Cape Coast", 1, 1, 350, false, false, "Available now", "Sample agent"),
  home("h8", "Furnished two-bedroom", "Apartment", "Greater Accra", "Community 11, Tema", 2, 1, 2600, true, true, "From 15 Jan 2027", "Sample agent"),
];
