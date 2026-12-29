import type { Database } from "../domain/types";

// Fictional people and places.
export const seed: Database = {
  people: [
    { id: "ama", name: "Ama Owusu", role: "landlord", contact: "ama@example.com" },
    { id: "nana", name: "Nana Ofori", role: "landlord", contact: "nana@example.com" },
    { id: "yaw", name: "Yaw Asante", role: "manager" },
    { id: "kofi", name: "Kofi Boateng", role: "tenant", contact: "kofi@example.com" },
    { id: "efua", name: "Efua Mensah", role: "tenant" },
    { id: "kwame", name: "Kwame Adjei", role: "tenant" },
    { id: "abena", name: "Abena Sarpong", role: "tenant" },
  ],
  properties: [
    { id: "legon", name: "Palm Court", area: "East Legon, Accra", ownerId: "ama", managerId: "yaw" },
    { id: "tema", name: "Harbour View", area: "Community 5, Tema", ownerId: "ama" },
    { id: "ahodwo", name: "Cedar House", area: "Ahodwo, Kumasi", ownerId: "nana", managerId: "yaw" },
  ],
  units: [
    { id: "b2", propertyId: "legon", name: "Unit B2" },
    { id: "b3", propertyId: "legon", name: "Unit B3" },
    { id: "c2", propertyId: "legon", name: "Unit C2" },
    { id: "t1", propertyId: "tema", name: "Flat 1" },
    { id: "t2", propertyId: "tema", name: "Flat 2" },
    { id: "k1", propertyId: "ahodwo", name: "Chamber and hall 1" },
  ],
  tenancies: [
    { id: "ten-kofi", unitId: "b2", tenantId: "kofi", start: "2026-01-01", end: "2027-12-31", monthlyRent: 120000, advanceMonths: 6, invite: "Accepted" },
    { id: "ten-efua", unitId: "b3", tenantId: "efua", start: "2026-07-01", end: "2027-06-30", monthlyRent: 150000, advanceMonths: 6, invite: "Accepted" },
    { id: "ten-kwame", unitId: "t1", tenantId: "kwame", start: "2026-09-01", end: "2027-08-31", monthlyRent: 90000, advanceMonths: 6, invite: "Accepted" },
    { id: "ten-abena", unitId: "k1", tenantId: "abena", start: "2025-03-01", end: "2026-02-28", monthlyRent: 60000, advanceMonths: 6, invite: "Accepted" },
  ],
  payments: [
    { id: "p1", tenancyId: "ten-kofi", amount: 720000, method: "Bank transfer", from: "2026-01-01", to: "2026-06-30", recordedBy: "kofi", recordedAt: "2025-12-15T10:00:00Z" },
    { id: "p2", tenancyId: "ten-kofi", amount: 720000, method: "Mobile Money", from: "2026-07-01", to: "2026-12-31", recordedBy: "kofi", recordedAt: "2026-06-12T11:30:00Z" },
    { id: "p3", tenancyId: "ten-kofi", amount: 720000, method: "Mobile Money", from: "2027-01-01", to: "2027-06-30", reference: "SAMPLE-4821", recordedBy: "kofi", recordedAt: "2026-12-12T09:14:00Z" },
    { id: "p4", tenancyId: "ten-efua", amount: 900000, method: "Cash", from: "2026-07-01", to: "2026-12-31", recordedBy: "yaw", recordedAt: "2026-06-28T15:00:00Z" },
    { id: "p5", tenancyId: "ten-kwame", amount: 540000, method: "Mobile Money", from: "2026-09-01", to: "2027-02-28", recordedBy: "ama", recordedAt: "2026-08-30T08:00:00Z" },
    { id: "p6", tenancyId: "ten-abena", amount: 360000, method: "Cash", from: "2025-03-01", to: "2025-08-31", recordedBy: "nana", recordedAt: "2025-03-01T09:00:00Z" },
  ],
  responses: [
    { id: "r1", paymentId: "p1", by: "ama", at: "2025-12-16T08:00:00Z", kind: "acknowledged" },
    { id: "r2", paymentId: "p2", by: "ama", at: "2026-06-13T08:02:00Z", kind: "acknowledged" },
    { id: "r3", paymentId: "p4", by: "efua", at: "2026-06-29T18:20:00Z", kind: "acknowledged" },
    { id: "r4", paymentId: "p5", by: "kwame", at: "2026-09-02T19:00:00Z", kind: "disputed", note: "I paid GH₵ 4,500, not GH₵ 5,400." },
    { id: "r5", paymentId: "p6", by: "abena", at: "2025-03-02T12:00:00Z", kind: "acknowledged" },
  ],
  maintenance: [
    { id: "m1", tenancyId: "ten-kofi", title: "Leaking kitchen tap", priority: "Medium", status: "In progress", openedAt: "2026-12-10" },
    { id: "m2", tenancyId: "ten-efua", title: "Faulty bedroom socket", priority: "High", status: "Submitted", openedAt: "2026-12-21" },
    { id: "m3", tenancyId: "ten-kwame", title: "Loose window latch", priority: "Low", status: "Completed", openedAt: "2026-10-04" },
  ],
  inspections: [
    { id: "i1", tenancyId: "ten-kofi", type: "Move-in", date: "2026-01-02" },
    { id: "i2", tenancyId: "ten-efua", type: "Periodic", date: "2027-01-15" },
    { id: "i3", tenancyId: "ten-abena", type: "Move-out", date: "2026-02-28" },
  ],
};
