import type { Database, Payment, Response, Tenancy } from "./types";

export const ADVANCE_LIMIT_MONTHS = 6;

export type Status = "Awaiting acknowledgement" | "Acknowledged" | "Disputed" | "Corrected";
export type Side = "landlord" | "tenant";

/** Which side of a tenancy a person is on, or null if it is none of their business. */
export function sideOf(db: Database, personId: string, tenancyId: string): Side | null {
  const tenancy = db.tenancies.find((t) => t.id === tenancyId);
  if (!tenancy) return null;
  if (tenancy.tenantId === personId) return "tenant";
  const unit = db.units.find((u) => u.id === tenancy.unitId);
  const property = db.properties.find((p) => p.id === unit?.propertyId);
  return property && (property.ownerId === personId || property.managerId === personId) ? "landlord" : null;
}

export function tenanciesFor(db: Database, personId: string): Tenancy[] {
  return db.tenancies.filter((t) => sideOf(db, personId, t.id) !== null);
}

/** Status is worked out from the history, so it can never disagree with it. */
export function statusOf(db: Database, paymentId: string): Status {
  if (db.payments.some((p) => p.corrects === paymentId)) return "Corrected";
  const latest = db.responses.filter((r) => r.paymentId === paymentId).at(-1);
  if (!latest) return "Awaiting acknowledgement";
  return latest.kind === "acknowledged" ? "Acknowledged" : "Disputed";
}

/** Only the other side may respond to an entry. */
export function canRespond(db: Database, personId: string, payment: Payment): boolean {
  const mine = sideOf(db, personId, payment.tenancyId);
  const theirs = sideOf(db, payment.recordedBy, payment.tenancyId);
  return mine !== null && mine !== theirs && statusOf(db, payment.id) !== "Corrected";
}

export function respond(
  db: Database,
  personId: string,
  paymentId: string,
  kind: Response["kind"],
  note = "",
  at = new Date().toISOString(),
): Database {
  const payment = db.payments.find((p) => p.id === paymentId);
  if (!payment || !canRespond(db, personId, payment)) throw new Error("You cannot respond to this entry.");
  if (kind === "disputed" && !note.trim()) throw new Error("Say what looks wrong.");
  const response: Response = { id: `r${db.responses.length + 1}`, paymentId, by: personId, at, kind, note: note.trim() || undefined };
  return { ...db, responses: [...db.responses, response] };
}

function dayAfter(date: string): string {
  const next = new Date(`${date}T00:00:00Z`);
  next.setUTCDate(next.getUTCDate() + 1);
  return next.toISOString().slice(0, 10);
}

/** The date rent is covered to, with no gaps. Disputed and corrected entries do not count. */
export function paidUpTo(db: Database, tenancy: Tenancy, acknowledgedOnly = false): string | null {
  const counted = db.payments
    .filter((p) => p.tenancyId === tenancy.id)
    .filter((p) => {
      const status = statusOf(db, p.id);
      return acknowledgedOnly ? status === "Acknowledged" : status === "Acknowledged" || status === "Awaiting acknowledgement";
    })
    .sort((a, b) => a.from.localeCompare(b.from));
  let covered: string | null = null;
  for (const payment of counted) {
    if (payment.from > (covered ? dayAfter(covered) : tenancy.start)) break;
    if (!covered || payment.to > covered) covered = payment.to;
  }
  return covered;
}

/** A warning for tenancies over six months that ask for more than the advance limit. */
export function advanceWarning(tenancy: Pick<Tenancy, "start" | "end" | "advanceMonths">): string | null {
  const sixMonthsOn = new Date(`${tenancy.start}T00:00:00Z`);
  sixMonthsOn.setUTCMonth(sixMonthsOn.getUTCMonth() + 6);
  const longTenancy = tenancy.end >= sixMonthsOn.toISOString().slice(0, 10);
  return longTenancy && tenancy.advanceMonths > ADVANCE_LIMIT_MONTHS
    ? `More than ${ADVANCE_LIMIT_MONTHS} months' advance is above the legal limit for this tenancy.`
    : null;
}

export function isActive(tenancy: Tenancy, today: string): boolean {
  return tenancy.start <= today && today <= tenancy.end;
}

/** The first day that no recorded payment covers, or null if the whole term is covered. */
export function uncoveredFrom(db: Database, tenancy: Tenancy): string | null {
  const covered = paidUpTo(db, tenancy);
  if (!covered) return tenancy.start;
  return covered >= tenancy.end ? null : dayAfter(covered);
}

export type Activity = { id: string; at: string; tenancyId: string; personId?: string; text: string };

/** A newest-first trail built from the records themselves. */
export function activityFor(db: Database, personId: string): Activity[] {
  const mine = new Set(tenanciesFor(db, personId).map((t) => t.id));
  const payments = db.payments.map((p) => ({ id: p.id, at: p.recordedAt, tenancyId: p.tenancyId, personId: p.recordedBy, text: "recorded a payment" }));
  const responses = db.responses.map((r) => ({
    id: r.id,
    at: r.at,
    tenancyId: db.payments.find((p) => p.id === r.paymentId)!.tenancyId,
    personId: r.by,
    text: `${r.kind} a payment`,
  }));
  const repairs = db.maintenance.map((m) => ({ id: m.id, at: m.openedAt, tenancyId: m.tenancyId, personId: undefined, text: `Repair opened: ${m.title}` }));
  return [...payments, ...responses, ...repairs].filter((a) => mine.has(a.tenancyId)).sort((a, b) => b.at.localeCompare(a.at));
}

/** The last day of a period of whole months, never running past the end of the tenancy. */
export function periodEnd(from: string, months: number, tenancyEnd: string): string {
  const date = new Date(`${from}T00:00:00Z`);
  date.setUTCMonth(date.getUTCMonth() + months);
  date.setUTCDate(date.getUTCDate() - 1);
  const end = date.toISOString().slice(0, 10);
  return end < tenancyEnd ? end : tenancyEnd;
}

export type NewPayment = Pick<Payment, "tenancyId" | "amount" | "method" | "from" | "to" | "reference" | "evidence">;

export function recordPayment(db: Database, personId: string, input: NewPayment, at = new Date().toISOString()): Database {
  const tenancy = db.tenancies.find((t) => t.id === input.tenancyId);
  if (!tenancy || !sideOf(db, personId, tenancy.id)) throw new Error("This is not your tenancy.");
  if (!Number.isInteger(input.amount) || input.amount <= 0) throw new Error("Enter an amount above zero.");
  if (input.from > input.to || input.from < tenancy.start || input.to > tenancy.end) throw new Error("The period must fall inside the tenancy.");
  const overlaps = db.payments.some((p) => {
    const status = statusOf(db, p.id);
    return p.tenancyId === tenancy.id && status !== "Disputed" && status !== "Corrected" && p.from <= input.to && input.from <= p.to;
  });
  if (overlaps) throw new Error("A payment is already recorded for some of these months.");
  const payment: Payment = { ...input, id: `p${db.payments.length + 1}`, recordedBy: personId, recordedAt: at };
  return { ...db, payments: [...db.payments, payment] };
}

export type NewRepair = { tenancyId: string; title: string; category: string; description: string; priority: "Low" | "Medium" | "High"; photos: string[] };

export function reportRepair(db: Database, personId: string, input: NewRepair, at = new Date().toISOString()): Database {
  if (!sideOf(db, personId, input.tenancyId)) throw new Error("This is not your tenancy.");
  if (!input.title.trim()) throw new Error("Describe the problem in a few words.");
  const repair = { ...input, title: input.title.trim(), id: `m${db.maintenance.length + 1}`, status: "Submitted" as const, openedAt: at.slice(0, 10) };
  return { ...db, maintenance: [...db.maintenance, repair] };
}

/** A correction is a new entry. The disputed one stays in the history. */
export function correctPayment(db: Database, personId: string, paymentId: string, amount: number, at = new Date().toISOString()): Database {
  const old = db.payments.find((p) => p.id === paymentId);
  if (!old || statusOf(db, paymentId) !== "Disputed") throw new Error("Only a disputed entry can be corrected.");
  const side = sideOf(db, personId, old.tenancyId);
  if (!side || side !== sideOf(db, old.recordedBy, old.tenancyId)) throw new Error("Only the side that recorded it can correct it.");
  if (!Number.isInteger(amount) || amount <= 0) throw new Error("Enter an amount above zero.");
  const next: Payment = { ...old, id: `p${db.payments.length + 1}`, amount, recordedBy: personId, recordedAt: at, corrects: old.id };
  return { ...db, payments: [...db.payments, next] };
}
