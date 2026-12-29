import type { Home } from "../data/homes";

export function checkHome(h: Pick<Home, "title" | "area" | "rent" | "advance" | "deposit" | "beds" | "baths">) {
  if (!h.title.trim() || !h.area.trim()) throw new Error("Enter a title and a location.");
  if (!Number.isInteger(h.rent) || h.rent <= 0) throw new Error("Enter the monthly rent in whole cedis.");
  if (!Number.isInteger(h.deposit) || h.deposit < 0) throw new Error("Enter a deposit of zero or more.");
  if (h.beds < 1 || h.baths < 0) throw new Error("Check the bedrooms and bathrooms.");
}
