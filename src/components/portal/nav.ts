import type { IconName } from "@/components/icons";
import type { Role } from "@/lib/domain/types";

export type NavItem = { label: string; icon: IconName; href?: string }; // no href means not built yet

export const demoUser: Record<Role, string> = { landlord: "ama", tenant: "kofi", manager: "yaw" };

const item = (label: string, icon: IconName, href?: string): NavItem => ({ label, icon, href });

export const nav: Record<Role, NavItem[]> = {
  landlord: [
    item("Dashboard", "dashboard", "/landlord/dashboard"), item("Properties", "property", "/landlord/properties"), item("Units", "unit"), item("Tenants", "tenant"),
    item("Tenant invitations", "tenant", "/landlord/invitations"), item("Tenancies", "agreement", "/landlord/tenancies/ten-kofi"), item("Photos and video", "inspection", "/landlord/media"), item("Listings", "property", "/landlord/listings"), item("Enquiries", "message", "/landlord/enquiries"), item("Payments", "payment", "/landlord/transactions"), item("Maintenance", "maintenance"), item("Inspections", "inspection", "/landlord/inspections"),
    item("Documents", "documents", "/landlord/documents"), item("Issues", "disputed", "/landlord/issues"), item("Complaint pack", "report", "/landlord/complaint"), item("Your rights", "security", "/rights"), item("Activity", "timeline"), item("Reports", "report"),
    item("Messages", "message", "/landlord/messages"), item("Notifications", "notification", "/landlord/notifications"), item("Team", "manager"), item("Settings", "settings", "/landlord/settings"),
  ],
  tenant: [
    item("Dashboard", "dashboard", "/tenant/dashboard"), item("Property", "property"), item("Tenancy", "agreement", "/tenant/tenancy"), item("My rental history", "timeline", "/tenant/history"), item("My account", "tenant", "/tenant/profile"), item("Payments", "payment", "/tenant/pay"),
    item("Maintenance", "maintenance"), item("Inspections", "inspection", "/tenant/inspections"), item("Documents", "documents", "/tenant/documents"), item("Records", "shared"),
    item("Acknowledgements", "acknowledged"), item("Issues", "disputed", "/tenant/issues"), item("Complaint pack", "report", "/tenant/complaint"), item("Your rights", "security", "/rights"), item("Messages", "message", "/tenant/messages"), item("Notifications", "notification", "/tenant/notifications"),
    item("Settings", "settings", "/tenant/settings"),
  ],
  manager: [
    item("Dashboard", "dashboard", "/manager/dashboard"), item("Properties", "property", "/manager/properties"), item("Listings", "documents", "/manager/listings"), item("Enquiries", "message", "/manager/enquiries"), item("Photos and video", "inspection", "/manager/media"), item("Units", "unit"), item("Tenants", "tenant"),
    item("Tenant invitations", "tenant", "/manager/invitations"), item("Tenancies", "agreement"), item("Payments", "payment", "/manager/payments"), item("Maintenance", "maintenance"), item("Inspections", "inspection", "/manager/inspections"),
    item("Documents", "documents", "/manager/documents"), item("Issues", "disputed", "/manager/issues"), item("Reports", "report"), item("Activity", "timeline"),
    item("Team", "manager"), item("Permissions", "security"), item("Settings", "settings", "/manager/settings"),
  ],
};
