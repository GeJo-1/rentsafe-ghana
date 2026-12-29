import type { Database, DocCategory, Invitation, Issue, IssueEvent, Payment, Response, Room, Tenancy } from "./types";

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

export function addProperty(db: Database, ownerId: string, name: string, area: string): Database {
  if (!name.trim() || !area.trim()) throw new Error("Enter a name and a location.");
  return { ...db, properties: [...db.properties, { id: `prop${db.properties.length + 1}`, name: name.trim(), area: area.trim(), ownerId }] };
}

function manages(db: Database, personId: string, propertyId?: string) {
  return db.properties.some((p) => p.id === propertyId && (p.ownerId === personId || p.managerId === personId));
}

export function addUnit(db: Database, personId: string, propertyId: string, name: string): Database {
  if (!manages(db, personId, propertyId)) throw new Error("This is not your property.");
  const clean = name.trim();
  if (!clean) throw new Error("Name the unit.");
  if (db.units.some((u) => u.propertyId === propertyId && u.name.toLowerCase() === clean.toLowerCase())) throw new Error("That unit already exists.");
  return { ...db, units: [...db.units, { id: `u${db.units.length + 1}`, propertyId, name: clean }] };
}

export type NewTenancy = { unitId: string; tenantName: string; start: string; end: string; monthlyRent: number; advanceMonths: number };

export function createTenancy(db: Database, personId: string, input: NewTenancy): { db: Database; id: string } {
  const unit = db.units.find((u) => u.id === input.unitId);
  if (!unit || !manages(db, personId, unit.propertyId)) throw new Error("Choose one of your units.");
  if (!input.tenantName.trim()) throw new Error("Enter the tenant's name.");
  if (!input.start || !input.end || input.end <= input.start) throw new Error("The end date must be after the start date.");
  if (!Number.isInteger(input.monthlyRent) || input.monthlyRent <= 0) throw new Error("Enter the monthly rent.");
  if (db.tenancies.some((t) => t.unitId === unit.id && t.start <= input.end && input.start <= t.end)) throw new Error("This unit is already let for some of those dates.");
  const tenantId = `person${db.people.length + 1}`;
  const id = `ten${db.tenancies.length + 1}`;
  const { tenantName, ...terms } = input;
  return {
    id,
    db: { ...db, people: [...db.people, { id: tenantId, name: tenantName.trim(), role: "tenant" }], tenancies: [...db.tenancies, { ...terms, id, tenantId }] },
  };
}

function landlordOf(db: Database, personId: string, tenancyId: string): Tenancy {
  const tenancy = db.tenancies.find((t) => t.id === tenancyId);
  if (!tenancy || sideOf(db, personId, tenancyId) !== "landlord") throw new Error("Only the landlord's side can do this.");
  return tenancy;
}

const replaceTenancy = (db: Database, next: Tenancy): Database => ({ ...db, tenancies: db.tenancies.map((t) => (t.id === next.id ? next : t)) });

/** Terms are locked once the tenant has accepted, so they cannot change behind the tenant's back. */
export function setTerms(db: Database, personId: string, tenancyId: string, terms: Partial<Pick<Tenancy, "deposit" | "conditions" | "agreement">>): Database {
  const tenancy = landlordOf(db, personId, tenancyId);
  if (tenancy.invite === "Accepted") throw new Error("The tenant has accepted. These terms are locked.");
  return replaceTenancy(db, { ...tenancy, ...terms });
}

/** Simulated: no message is sent. */
export function advanceInvite(db: Database, personId: string, tenancyId: string): Database {
  const tenancy = landlordOf(db, personId, tenancyId);
  return replaceTenancy(db, { ...tenancy, invite: tenancy.invite ? "Accepted" : "Sent" });
}

export function updateProperty(db: Database, personId: string, propertyId: string, name: string, area: string): Database {
  if (!manages(db, personId, propertyId)) throw new Error("This is not your property.");
  if (!name.trim() || !area.trim()) throw new Error("Enter a name and a location.");
  return { ...db, properties: db.properties.map((p) => (p.id === propertyId ? { ...p, name: name.trim(), area: area.trim() } : p)) };
}

export const REPAIR_STAGES = ["Submitted", "Under review", "Approved", "In progress", "Completed", "Closed"] as const;

/** Moves a repair one stage forward and records who did it. */
export function advanceRepair(db: Database, personId: string, repairId: string, note = "", at = new Date().toISOString()): Database {
  const repair = db.maintenance.find((m) => m.id === repairId);
  if (!repair || sideOf(db, personId, repair.tenancyId) !== "landlord") throw new Error("Only the landlord's side can update a repair.");
  const status = REPAIR_STAGES[REPAIR_STAGES.indexOf(repair.status) + 1];
  if (!status) throw new Error("This repair is already closed.");
  const updates = [...(repair.updates ?? []), { by: personId, at, status, note: note.trim() }];
  return { ...db, maintenance: db.maintenance.map((m) => (m.id === repairId ? { ...m, status, updates } : m)) };
}

export type NewInspection = { tenancyId: string; type: "Move-in" | "Periodic" | "Move-out"; date: string; rooms: Room[] };

export function createInspection(db: Database, personId: string, input: NewInspection): Database {
  if (!sideOf(db, personId, input.tenancyId)) throw new Error("This is not your tenancy.");
  if (input.rooms.length === 0 || input.rooms.some((r) => !r.name.trim())) throw new Error("Add at least one named room.");
  if (input.rooms.some((r) => r.condition === "Damaged" && !r.note.trim())) throw new Error("Describe the damage in each damaged room.");
  return { ...db, inspections: [...db.inspections, { ...input, id: `i${db.inspections.length + 1}`, createdBy: personId, responses: [] }] };
}

export function canRespondToInspection(db: Database, personId: string, inspectionId: string): boolean {
  const report = db.inspections.find((i) => i.id === inspectionId);
  if (!report?.createdBy) return false;
  const mine = sideOf(db, personId, report.tenancyId);
  return mine !== null && mine !== sideOf(db, report.createdBy, report.tenancyId) && report.responses?.at(-1)?.kind !== "acknowledged";
}

export function respondToInspection(db: Database, personId: string, inspectionId: string, kind: "acknowledged" | "disputed", note = "", at = new Date().toISOString()): Database {
  if (!canRespondToInspection(db, personId, inspectionId)) throw new Error("You cannot respond to this report.");
  if (kind === "disputed" && !note.trim()) throw new Error("Say what you disagree with.");
  const response = { by: personId, at, kind, note: note.trim() };
  return { ...db, inspections: db.inspections.map((i) => (i.id === inspectionId ? { ...i, responses: [...(i.responses ?? []), response] } : i)) };
}

export type LibraryItem = { id: string; tenancyId: string; title: string; category: DocCategory; at?: string; by?: string; data?: string; privateToSide?: boolean };

/** Everything a person is allowed to see, gathered from the records it belongs to. */
export function documentsFor(db: Database, personId: string): LibraryItem[] {
  const mine = new Set(tenanciesFor(db, personId).map((t) => t.id));
  const agreements: LibraryItem[] = db.tenancies.filter((t) => t.agreement).map((t) => ({ id: `a-${t.id}`, tenancyId: t.id, title: t.agreement!.name, category: "Agreement", data: t.agreement!.data }));
  const receipts: LibraryItem[] = db.payments.filter((p) => p.evidence).map((p) => ({ id: `e-${p.id}`, tenancyId: p.tenancyId, title: p.evidence!.name, category: "Receipt", at: p.recordedAt, by: p.recordedBy }));
  const photos: LibraryItem[] = db.inspections.flatMap((i) =>
    (i.rooms ?? []).flatMap((room, r) => room.photos.map((data, n) => ({ id: `${i.id}-${r}-${n}`, tenancyId: i.tenancyId, title: `${room.name}, photo ${n + 1}`, category: "Photo" as const, at: i.date, by: i.createdBy, data }))),
  );
  const uploads: LibraryItem[] = (db.documents ?? []).map((d) => ({ ...d, category: d.category }));
  return [...agreements, ...receipts, ...photos, ...uploads].filter(
    (d) => mine.has(d.tenancyId) && (!d.privateToSide || sideOf(db, personId, d.tenancyId) === sideOf(db, d.by!, d.tenancyId)),
  );
}

export function addDocument(db: Database, personId: string, input: Pick<LibraryItem, "tenancyId" | "title" | "category" | "data" | "privateToSide">, at = new Date().toISOString()): Database {
  if (!sideOf(db, personId, input.tenancyId)) throw new Error("This is not your tenancy.");
  if (!input.title.trim() || !input.data) throw new Error("Choose a file and give it a title.");
  const documents = db.documents ?? [];
  return { ...db, documents: [...documents, { ...input, title: input.title.trim(), data: input.data, id: `d${documents.length + 1}`, by: personId, at }] };
}

export function issueStatus(db: Database, issue: Issue): string {
  const last = issue.events.at(-1);
  if (!last) return "Submitted";
  const fixed = { close: "Closed", accept: "Resolved", propose: "Under Review", reject: "Action Required", action: "Action Required", escalate: "Escalated" } as const;
  if (last.kind !== "message") return fixed[last.kind];
  return sideOf(db, last.by, issue.tenancyId) === sideOf(db, issue.raisedBy, issue.tenancyId) ? "Awaiting Response" : "Under Review";
}

export function raiseIssue(db: Database, personId: string, input: Pick<Issue, "tenancyId" | "category" | "title" | "description">, at = new Date().toISOString()): Database {
  if (!sideOf(db, personId, input.tenancyId)) throw new Error("This is not your tenancy.");
  if (!input.title.trim() || !input.description.trim()) throw new Error("Add a title and say what happened.");
  const issues = db.issues ?? [];
  const id = `RS-${at.slice(0, 4)}-${String(issues.length + 1).padStart(4, "0")}`;
  return { ...db, issues: [...issues, { ...input, id, raisedBy: personId, raisedAt: at, events: [] }] };
}

/** Which next steps are open to this person. */
export function issueSteps(db: Database, personId: string, issue: Issue): IssueEvent["kind"][] {
  const side = sideOf(db, personId, issue.tenancyId);
  const last = issue.events.at(-1);
  if (!side || last?.kind === "close") return [];
  if (last?.kind === "accept") return ["close"];
  // A proposed resolution is answered by the other side.
  if (last?.kind === "propose") return side === sideOf(db, last.by, issue.tenancyId) ? ["message"] : ["accept", "reject", "message"];
  return ["message", "action", "propose", "escalate"];
}

export function addIssueEvent(db: Database, personId: string, issueId: string, kind: IssueEvent["kind"], text = "", due?: string, at = new Date().toISOString()): Database {
  const issue = db.issues?.find((i) => i.id === issueId);
  if (!issue || !issueSteps(db, personId, issue).includes(kind)) throw new Error("That step is not open to you.");
  if (!text.trim() && !["accept", "close"].includes(kind)) throw new Error("Write something first.");
  if (kind === "action" && !due) throw new Error("Choose a due date.");
  const event: IssueEvent = { by: personId, at, kind, text: text.trim(), due: kind === "action" ? due : undefined };
  return { ...db, issues: db.issues!.map((i) => (i.id === issueId ? { ...i, events: [...i.events, event] } : i)) };
}

export function sendMessage(db: Database, personId: string, tenancyId: string, text: string, at = new Date().toISOString()): Database {
  if (!sideOf(db, personId, tenancyId)) throw new Error("This is not your tenancy.");
  if (!text.trim()) throw new Error("Write a message first.");
  const messages = db.messages ?? [];
  return { ...db, messages: [...messages, { id: `msg${messages.length + 1}`, tenancyId, by: personId, at, text: text.trim() }] };
}

export type Notice = { id: string; at: string; tenancyId: string; kind: "Payments" | "Repairs" | "Messages"; text: string };

/** What other people did on your tenancies, newest first, minus anything you have switched off. */
export function noticesFor(db: Database, personId: string): Notice[] {
  const name = (id?: string) => db.people.find((p) => p.id === id)?.name;
  const trail: Notice[] = activityFor(db, personId)
    .filter((a) => a.personId !== personId)
    .map((a) => (a.personId ? { id: a.id, at: a.at, tenancyId: a.tenancyId, kind: "Payments", text: `${name(a.personId)} ${a.text}` } : { id: a.id, at: a.at, tenancyId: a.tenancyId, kind: "Repairs", text: a.text }));
  const mail: Notice[] = (db.messages ?? [])
    .filter((m) => m.by !== personId && sideOf(db, personId, m.tenancyId))
    .map((m) => ({ id: m.id, at: m.at, tenancyId: m.tenancyId, kind: "Messages", text: `${name(m.by)} sent a message` }));
  const muted = db.muted?.[personId] ?? [];
  return [...trail, ...mail].filter((n) => !muted.includes(n.kind)).sort((a, b) => b.at.localeCompare(a.at));
}

export function invitationStatus(invite: Invitation, now = new Date().toISOString()): Invitation["status"] | "Expired" {
  return invite.status === "Sent" && invite.expires < now ? "Expired" : invite.status;
}

/** Sending again replaces any open invitation for the same tenancy. Simulated: nothing is delivered. */
export function sendInvitation(db: Database, personId: string, tenancyId: string, contact: string, at = new Date().toISOString()): Database {
  const tenancy = landlordOf(db, personId, tenancyId);
  const clean = contact.trim().toLowerCase();
  if (!clean) throw new Error("Enter the tenant's email or phone number.");
  if (tenancy.invite === "Accepted" || tenancy.ended) throw new Error("This tenancy cannot be invited again.");
  const invites = (db.invitations ?? []).map((i) => (i.tenancyId === tenancyId && i.status === "Sent" ? { ...i, status: "Cancelled" as const } : i));
  const expires = new Date(Date.parse(at) + 14 * 86400000).toISOString();
  const code = `INV-${invites.length + 1}-${tenancyId}`;
  return replaceTenancy({ ...db, invitations: [...invites, { code, tenancyId, contact: clean, sentBy: personId, sentAt: at, expires, status: "Sent" }] }, { ...tenancy, invite: "Sent" });
}

export function cancelInvitation(db: Database, personId: string, code: string): Database {
  const invite = db.invitations?.find((i) => i.code === code);
  if (!invite || invite.status !== "Sent") throw new Error("Only an open invitation can be cancelled.");
  landlordOf(db, personId, invite.tenancyId);
  return { ...db, invitations: db.invitations!.map((i) => (i.code === code ? { ...i, status: "Cancelled" } : i)) };
}

/** The contact must match. A person who already has an account keeps it. This signs nothing. */
export function answerInvitation(db: Database, code: string, contact: string, answer: "Accepted" | "Declined", at = new Date().toISOString()): Database {
  const invite = db.invitations?.find((i) => i.code === code);
  if (!invite || invitationStatus(invite, at) !== "Sent") throw new Error("This invitation is no longer open.");
  if (contact.trim().toLowerCase() !== invite.contact) throw new Error("That does not match the contact this invitation was sent to.");
  const next = { ...db, invitations: db.invitations!.map((i) => (i.code === code ? { ...i, status: answer } : i)) };
  if (answer === "Declined") return next;
  const tenancy = db.tenancies.find((t) => t.id === invite.tenancyId)!;
  const account = db.people.find((p) => p.contact === invite.contact);
  const people = account ? db.people : db.people.map((p) => (p.id === tenancy.tenantId ? { ...p, contact: invite.contact } : p));
  return replaceTenancy({ ...next, people }, { ...tenancy, tenantId: account?.id ?? tenancy.tenantId, invite: "Accepted" });
}

/** Closes a tenancy. Nothing is deleted. */
export function endTenancy(db: Database, personId: string, tenancyId: string, today: string): Database {
  const tenancy = landlordOf(db, personId, tenancyId);
  if (tenancy.ended) throw new Error("This tenancy has already ended.");
  return replaceTenancy(db, { ...tenancy, ended: true, end: today < tenancy.start ? tenancy.start : today < tenancy.end ? today : tenancy.end });
}

export function historyFor(db: Database, personId: string) {
  const mine = db.tenancies.filter((t) => t.tenantId === personId && t.invite !== "Sent").sort((a, b) => b.start.localeCompare(a.start));
  return { current: mine.filter((t) => !t.ended), previous: mine.filter((t) => t.ended) };
}

const cleanContact = (contact: string) => contact.trim().toLowerCase();

export function registerTenant(db: Database, name: string, contact: string): { db: Database; id: string } {
  const clean = cleanContact(contact);
  if (!name.trim() || !clean) throw new Error("Enter your name and an email or phone number.");
  if (db.people.some((p) => p.contact === clean)) throw new Error("An account already uses that contact. Sign in instead.");
  const id = `person${db.people.length + 1}`;
  return { id, db: { ...db, people: [...db.people, { id, name: name.trim(), role: "tenant", contact: clean }] } };
}

/** The account and its history stay the same; only the way to reach it changes. */
export function changeContact(db: Database, personId: string, contact: string): Database {
  const clean = cleanContact(contact);
  if (!clean) throw new Error("Enter an email or phone number.");
  if (db.people.some((p) => p.contact === clean && p.id !== personId)) throw new Error("Another account already uses that contact.");
  return { ...db, people: db.people.map((p) => (p.id === personId ? { ...p, contact: clean } : p)) };
}

/** A request gives the landlord nothing but the tenant's name, contact and note. */
export function requestConnection(db: Database, tenantId: string, landlordContact: string, note: string): Database {
  const to = cleanContact(landlordContact);
  if (!to || !note.trim()) throw new Error("Enter your landlord's contact and which home you rent.");
  const requests = db.connections ?? [];
  if (requests.some((r) => r.tenantId === tenantId && r.to === to)) throw new Error("You have already asked this landlord.");
  return { ...db, connections: [...requests, { tenantId, to, note: note.trim() }] };
}
