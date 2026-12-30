# Mazowe College admissions branch

The interactive plan and accompanying design notes describe the original site and target architecture. This release record describes the implementation after planning. The branch has not been deployed.

## What changed

The original agricultural site, images, Next routing, forms, Prisma records, migrations and Supabase integration remain in place. Staff can change homepage copy, publish a privacy notice and select approved programme and qualification combinations for the proposed August 2027 intake. The default is closed. Existing records without verified owners stay unlinked.

Applicants use email codes, save a draft, review answers and receive an application ID. A unique owner prevents a second application for the current single-intake system. An identical replay returns the original reference. A different submission returns conflict. The authenticated account owns the status timeline. Admin updates require the current version, valid transition and a staff account different from the owner. Staff messages are public to that applicant. Replies and confirmations are transactional. No external AI sees records.

## Verification

- Local PostgreSQL accepted all four migrations. The first two are inherited.
- Next production build, TypeScript and ESLint were exercised with local settings.
- Chromium exercised staff login, intake opening, local chat routing, applicant email code flow with a simulated provider, draft reload, review, receipt, staff updates, information response, approval and offer confirmation. A second session saw a blank form and no first-user reference. Non-admin staff access redirected. A contact message persisted. Staff submitted a follow-up status and a homepage edit. Closing intake rejected an authenticated post. An anonymous post was denied.
- Documentation smoke test over localhost found 20 sections and 171 clickable node instances across 11 diagrams. Navigation, diagram switching, zoom, node details, local checkbox persistence, reset, JSON export and import, filtering, theme and search were exercised. Managed Chromium blocked direct file navigation in the test environment.
- No live mail, real student data, production migration, internet-facing traffic, deployed permission policy, backup restore or legal approval was tested.

## Changes from the design

The initial implementation uses an Intake row with an approved list rather than separate normalized Offering records. The Application owner is the verified auth ID. It supports one current intake and one application per account. Decisions and responses live in ApplicationEvent. There is no external mail outbox, granular approver role, document upload, automated retention job, or student system. Existing programmes and levels are proposals only. See README.md for launch dependencies and the controls to keep intake closed.
