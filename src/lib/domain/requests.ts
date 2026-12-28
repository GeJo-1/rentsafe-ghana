export type Request = { id: string; hostelId: string; kind: "Enquiry" | "Reservation"; status: "Sent" | "Replied" | "Accepted" | "Declined" | "Confirmed" | "Withdrawn"; message: string; at: string; reply?: string };

export type Step = "Replied" | "Accepted" | "Declined" | "Confirmed" | "Withdrawn";

const closed = ["Declined", "Withdrawn"];

export function createRequest(list: Request[], hostel: { id: string; spaces: number }, kind: Request["kind"], message: string, at = new Date().toISOString()): Request[] {
  if (kind === "Enquiry" && !message.trim()) throw new Error("Write your question first.");
  if (kind === "Reservation" && hostel.spaces < 1) throw new Error("This hostel is full.");
  if (kind === "Reservation" && list.some((r) => r.hostelId === hostel.id && r.kind === kind && !closed.includes(r.status))) throw new Error("You already have a reservation request here.");
  return [...list, { id: `REQ-${list.length + 1}`, hostelId: hostel.id, kind, status: "Sent", message: message.trim(), at }];
}

/** Who may do what next. A request is never confirmed until the operator accepts and the student confirms. */
export function nextSteps(request: Request): { operator: Step[]; student: Step[] } {
  const { kind, status } = request;
  if (kind === "Enquiry") return { operator: status === "Sent" ? ["Replied"] : [], student: closed.includes(status) ? [] : ["Withdrawn"] };
  if (status === "Sent") return { operator: ["Accepted", "Declined"], student: ["Withdrawn"] };
  if (status === "Accepted") return { operator: [], student: ["Confirmed", "Withdrawn"] };
  return { operator: [], student: [] };
}

export type Listing = { price: number; spaces: number };

export function checkListing({ price, spaces }: Listing): Listing {
  if (!Number.isInteger(price) || price <= 0) throw new Error("Enter a price in whole cedis, above zero.");
  if (!Number.isInteger(spaces) || spaces < 0) throw new Error("Spaces must be zero or more.");
  return { price, spaces };
}
