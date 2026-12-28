import type { IconName } from "@/components/icons";

export type Audience = { href: string; short: string; name: string; icon: IconName; summary: string; points: string[]; action: [string, string]; note?: string };

export const audiences: Audience[] = [
  { href: "/students", short: "Students", name: "Student accommodation", icon: "unit", summary: "Coming soon: find and compare hostels near your campus.",
    points: ["Search by university and budget", "Compare prices, rooms and facilities", "Check what has been assessed", "Send enquiries and reservation requests"],
    action: ["Try the sample search", "/hostels"], note: "Preview only. The hostels are invented and there are no real listings yet." },
  { href: "/hostel-operators", short: "Hostel operators", name: "For hostel operators", icon: "property", summary: "Present your hostel and handle student requests.", points: [], action: ["Try the operator demo", "/operator/dashboard"] },
  { href: "/tenants", short: "Tenants", name: "For tenants", icon: "tenant", summary: "Keep your agreement, payments and proof together.",
    points: ["See your tenancy terms", "Submit payments with evidence", "Report repairs and follow them", "Raise issues and prepare a complaint pack"],
    action: ["Try the tenant demo", "/tenant/dashboard"] },
  { href: "/landlords", short: "Landlords", name: "For landlords", icon: "landlord", summary: "See every unit, record and repair in one view.",
    points: ["Add properties, units and tenancies", "Respond to payment records", "Carry out inspections", "Manage repairs and issues"],
    action: ["Try the landlord demo", "/landlord/dashboard"] },
  { href: "/property-managers", short: "Managers", name: "For property managers", icon: "manager", summary: "Run many properties from one desk.",
    points: ["View managed properties and occupancy", "Respond to payments for landlords", "Move repairs through each stage", "Keep a trail of your actions"],
    action: ["Try the manager demo", "/manager/dashboard"], note: "Staff permissions are planned." },
  { href: "/rental-support", short: "Support", name: "Rental support", icon: "disputed", summary: "Understand the rules and organise your evidence.",
    points: ["Read plain-language guidance", "Record issues and replies", "Gather documents and photos", "Print a complaint preparation pack"],
    action: ["Prepare a sample pack", "/tenant/complaint"], note: "RentSafe is not Rent Control. Preparing a pack does not file a complaint." },
  { href: "/partnerships", short: "Partnerships", name: "Institutions and professionals", icon: "shared", summary: "Universities, associations and others who may want to work with us.", points: [], action: ["Make an enquiry", "/partnerships"] },
];
