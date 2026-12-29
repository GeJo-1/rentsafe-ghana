import type { Hostel } from "../data/hostels";

export type Filters = { query: string; campus: string; room: string; min: number; max: number; km: number; facilities: string[]; openOnly: boolean; sort: "Nearest to campus" | "Lowest price" | "Highest price" | "Recently updated" };

export const defaults: Filters = { query: "", campus: "All", room: "Any", min: 0, max: 0, km: 0, facilities: [], openOnly: false, sort: "Nearest to campus" };

/** The price and spaces for the chosen room type, or the listing's headline figures. Null if it has no such room. */
export function offer(h: Hostel, room: string) {
  if (room === "Any") return { price: h.price, spaces: h.spaces, room: h.room };
  if (h.rooms) return h.rooms.map((r) => ({ price: r.price, spaces: r.spaces, room: r.type })).find((r) => r.room === room) ?? null;
  return h.room === room ? { price: h.price, spaces: h.spaces, room: h.room } : null;
}

// Zero means "no limit" for min, max and distance.
export function searchHostels(list: Hostel[], f: Filters): Hostel[] {
  const words = f.query.trim().toLowerCase();
  const price = (h: Hostel) => offer(h, f.room)!.price;
  return list
    .filter((h) => {
      const o = offer(h, f.room);
      return (
        !!o &&
        (f.campus === "All" || h.campus === f.campus) &&
        (!f.min || o.price >= f.min) &&
        (!f.max || o.price <= f.max) &&
        (!f.km || h.km <= f.km) &&
        (!f.openOnly || o.spaces > 0) &&
        f.facilities.every((x) => h.facilities.includes(x)) &&
        `${h.name} ${h.area} ${h.campus}`.toLowerCase().includes(words)
      );
    })
    .sort((a, b) => (f.sort === "Lowest price" ? price(a) - price(b) : f.sort === "Highest price" ? price(b) - price(a) : f.sort === "Recently updated" ? b.updated.localeCompare(a.updated) : a.km - b.km));
}
