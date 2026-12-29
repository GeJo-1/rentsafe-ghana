// The shapes of everything RentSafe stores. Money is in pesewas (GH₵ 1 = 100) to avoid rounding errors.
export type Role = "landlord" | "tenant" | "manager";

export type Person = { id: string; name: string; role: Role; contact?: string };

export type Property = { id: string; name: string; area: string; ownerId: string; managerId?: string };

export type Unit = { id: string; propertyId: string; name: string };

export type Tenancy = {
  id: string;
  unitId: string;
  tenantId: string;
  start: string; // dates are written YYYY-MM-DD
  end: string;
  monthlyRent: number;
  advanceMonths: number;
  deposit?: number;
  conditions?: string;
  invite?: "Sent" | "Accepted";
  ended?: boolean;
  agreement?: { name: string; data: string };
};

export type Payment = {
  id: string;
  tenancyId: string;
  amount: number;
  method: "Mobile Money" | "Bank transfer" | "Cash";
  from: string;
  to: string;
  reference?: string;
  recordedBy: string;
  recordedAt: string;
  evidence?: { name: string; size: number }; // file details only, until there is real storage
  corrects?: string; // id of the entry this one replaces
};

// Responses are only ever added. Nothing is edited or deleted.
export type Response = {
  id: string;
  paymentId: string;
  by: string;
  at: string;
  kind: "acknowledged" | "disputed";
  note?: string;
};

export type Maintenance = {
  id: string;
  tenancyId: string;
  title: string;
  priority: "Low" | "Medium" | "High";
  status: "Submitted" | "Under review" | "Approved" | "In progress" | "Completed" | "Closed";
  openedAt: string;
  category?: string;
  description?: string;
  photos?: string[];
  updates?: { by: string; at: string; status: string; note: string }[];
};

export type Room = { name: string; condition: "Good" | "Fair" | "Damaged"; note: string; photos: string[] };

export type Inspection = {
  id: string;
  tenancyId: string;
  type: "Move-in" | "Periodic" | "Move-out";
  date: string;
  rooms?: Room[];
  createdBy?: string;
  responses?: { by: string; at: string; kind: "acknowledged" | "disputed"; note: string }[];
};

export type DocCategory = "Agreement" | "Receipt" | "Photo" | "Notice" | "Other";

export type Doc = { id: string; tenancyId: string; title: string; category: DocCategory; data: string; by: string; at: string; privateToSide?: boolean };

export type IssueEvent = { by: string; at: string; kind: "message" | "action" | "propose" | "accept" | "reject" | "escalate" | "close"; text: string; due?: string };

export type Issue = { id: string; tenancyId: string; category: string; title: string; description: string; raisedBy: string; raisedAt: string; events: IssueEvent[] };

export type Message = { id: string; tenancyId: string; by: string; at: string; text: string };

export type Invitation = { code: string; tenancyId: string; contact: string; sentBy: string; sentAt: string; expires: string; status: "Sent" | "Accepted" | "Declined" | "Cancelled" };

export type Database = {
  invitations?: Invitation[];
  connections?: { tenantId: string; to: string; note: string }[];
  messages?: Message[];
  muted?: Record<string, string[]>;
  seen?: Record<string, string>;
  issues?: Issue[];
  documents?: Doc[];
  people: Person[];
  properties: Property[];
  units: Unit[];
  tenancies: Tenancy[];
  payments: Payment[];
  responses: Response[];
  maintenance: Maintenance[];
  inspections: Inspection[];
};
