import type { IconName } from "@/components/icons";
import type { Role } from "@/lib/domain/types";

export type NavItem = { label: string; icon: IconName; href?: string }; // no href means not built yet

export const demoUser: Record<Role, string> = { landlord: "ama", tenant: "kofi", manager: "yaw" };

const item = (label: string, icon: IconName, href?: string): NavItem => ({ label, icon, href });

export const nav: Record<Role, NavItem[]> = {
  landlord: [
    item("Dashboard", "dashboard", "/landlord/dashboard"), item("Properties", "property", "/landlord/properties"), item("Units", "unit", "/landlord/units"), item("Tenants", "tenant", "/landlord/tenants"),
    item("Tenant invitations", "tenant", "/landlord/invitations"), item("Tenancies", "agreement", "/landlord/tenancies/ten-kofi"), item("Photos and video", "inspection", "/landlord/media"), item("Listings", "property", "/landlord/listings"), item("Enquiries", "message", "/landlord/enquiries"), item("Payments", "payment", "/landlord/transactions"), item("Maintenance", "maintenance", "/landlord/maintenance"), item("Inspections", "inspection", "/landlord/inspections"),
    item("Documents", "documents", "/landlord/documents"), item("Issues", "disputed", "/landlord/issues"), item("Complaint pack", "report", "/landlord/complaint"), item("Your rights", "security", "/rights"), item("Activity", "timeline", "/landlord/activity"), item("Reports", "report", "/landlord/reports"),
    item("Messages", "message", "/landlord/messages"), item("Notifications", "notification", "/landlord/notifications"), item("Team", "manager", "/landlord/team"), item("Settings", "settings", "/landlord/settings"),
  ],
  tenant: [
    item("Dashboard", "dashboard", "/tenant/dashboard"), item("Property", "property", "/tenant/property"), item("Tenancy", "agreement", "/tenant/tenancy"), item("My rental history", "timeline", "/tenant/history"), item("My account", "tenant", "/tenant/profile"), item("Payments", "payment", "/tenant/pay"),
    item("Maintenance", "maintenance", "/tenant/maintenance"), item("Inspections", "inspection", "/tenant/inspections"), item("Documents", "documents", "/tenant/documents"), item("Records", "shared", "/tenant/records"),
    item("Acknowledgements", "acknowledged", "/tenant/acknowledgements"), item("Issues", "disputed", "/tenant/issues"), item("Complaint pack", "report", "/tenant/complaint"), item("Your rights", "security", "/rights"), item("Messages", "message", "/tenant/messages"), item("Notifications", "notification", "/tenant/notifications"),
    item("Settings", "settings", "/tenant/settings"),
  ],
  manager: [
    item("Dashboard", "dashboard", "/manager/dashboard"), item("Properties", "property", "/manager/properties"), item("Listings", "documents", "/manager/listings"), item("Enquiries", "message", "/manager/enquiries"), item("Photos and video", "inspection", "/manager/media"), item("Units", "unit", "/manager/units"), item("Tenants", "tenant", "/manager/tenants"),
    item("Tenant invitations", "tenant", "/manager/invitations"), item("Tenancies", "agreement", "/manager/tenancies"), item("Payments", "payment", "/manager/payments"), item("Maintenance", "maintenance", "/manager/maintenance"), item("Inspections", "inspection", "/manager/inspections"),
    item("Documents", "documents", "/manager/documents"), item("Issues", "disputed", "/manager/issues"), item("Reports", "report", "/manager/reports"), item("Activity", "timeline", "/manager/activity"),
    item("Team", "manager", "/manager/team"), item("Permissions", "security", "/manager/permissions"), item("Settings", "settings", "/manager/settings"),
  ],
};
