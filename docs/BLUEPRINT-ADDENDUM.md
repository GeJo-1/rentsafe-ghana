# RentSafe blueprint: addendum 1

Extends the master specification. Nothing here is built yet unless a step says so.

## A. Evidence, attachments and documents

Formats: JPG, JPEG, PNG, WEBP; MP4, MOV and other common video; PDF; DOC, DOCX, XLS, XLSX where appropriate.

Uploads appear in: property records, tenancy records, payments, maintenance (tenant, landlord and manager), inspections (move-in, periodic, move-out), the document library (browse, search, preview, filter, download) and messages.

Requirements:
- Drag and drop plus file picker; several files at once; progress, success and error messages; retry.
- Preview images, play video and view PDFs in the app.
- Record uploader, date and time, type, and the linked property, tenancy or activity.
- Titles, captions, descriptions and notes.
- Files belong to their records, not to a loose pile.
- Keep originals; trace changes, replacements and removals.
- Authorised parties can acknowledge or disagree with evidence.
- Download single files or export them in a tenancy record or evidence report.
- Size limits, format validation, secure storage, malware scanning, access control.
- Private by default. Access only for the tenant, landlord and explicitly authorised managers or administrators. No public storage links.

## B. Resolution, complaints and administration

1. **Issues and complaints:** raised by tenants or landlords; categories, description, dates, property and tenancy references; unique reference number; attachments; history; respond, acknowledge or dispute; statuses Submitted, Awaiting Response, Under Review, Action Required, Resolved, Escalated, Closed; progress tracking.
2. **Communication and resolution centre:** messages and files; proposed resolutions, agreed actions, owners, due dates; reminders; history; acknowledge a resolution while keeping the right to disagree.
3. **Rent Control complaint preparation:** guided process; tenancy details, events, evidence and earlier attempts to resolve; automatic bundle of agreements, payments, messages, inspections and media; downloadable package; links to official procedures; always distinguish "prepared in RentSafe" from "submitted to or accepted by Rent Control".
4. **Landlord and manager administration:** issues across properties; respond; assign to team members; reminders, reporting, tracking; property-level and role-based permissions.
5. **Institutional workspace (future, only with formal approval):** case documentation, status, document review, referrals, category reporting, aggregated insights, public education.
6. **Rights and responsibilities centre:** agreements, rent, receipts, increases, deposits, maintenance, termination, eviction, preparing complaints; official contacts. Reviewed by qualified Ghanaian lawyers and kept current.

## C. Rules for everything

- Fair to all parties. Allegations are never shown as verified findings, and the other party can respond.
- RentSafe is not a government platform, is not endorsed by Rent Control, and cannot investigate or decide disputes.
- Access controls, privacy safeguards, audit trails and retention policies.
- Modular. Core features never depend on a Rent Control partnership.

## D. Where it fits in the build

| Phase | Adds |
|---|---|
| 3 Core application | Permissions model, audit trail |
| 4 Evidence workflows | Section A, issues (B1), resolution centre (B2) |
| 5 Reporting | Complaint package (B3), administration (B4), education centre (B6) |
| After the prototype | Institutional workspace (B5), real storage and malware scanning |

In the prototype, uploads are simulated or kept on the device. Real private storage and scanning need a backend.
