# Proposed Architecture

Use one modular Next application with PostgreSQL, Supabase identity and a private bucket only if documents are mandatory. Start with a server-controlled list of approved programme, level and intake combinations. A single closed switch must stop writes as well as public links. Retain staff-assisted follow-up until delivery and applicant accounts pass tests.

Build before launch · Applicant account, Draft and review, Private evidence, Decision log, Delivery outbox, Retention job, Intake controls. Defer course registration, payments, predictive models and microservices. A small team can restore and audit one database more readily than several independently deployed services.

# System Diagrams

Choose a view and select any node for its inputs, outputs and implementation notes. Arrows follow calls, chronology or parent relationships as indicated.

# Frontend Architecture

Keep server-rendered content for search and slow connections. Use shared PageHeader, Section, SectionHeading and ActionLink for consistent landmarks. Keep state in client forms and route query parameters for staff filters. Use a single h1, visible labels and focus the error summary. Preserve values after failure. Avoid storing personal answers in browser storage.

Tailwind v4 tokens in app/globals.css map Inter and Source Serif 4. Keep the green and gold contrast under keyboard focus and 200% zoom. Four PNGs total about 9 MiB and optimization is disabled. Supply responsive WebP sizes, reserve dimensions and defer below-fold images. Check placeholder assets for references before removal.

Page priorities
Home · Keep · P0 · Visitor · page header and approved content · verify navigation and mobile readability
About Mazowe College · Merge · P0 · Visitor · page header and approved content · verify navigation and mobile readability
Mission and Vision · Merge · P0 · Visitor · page header and approved content · verify navigation and mobile readability
Leadership · Defer · P2 · Visitor · page header and approved content · verify navigation and mobile readability
Academics · Keep · P0 · Visitor · page header and approved content · verify navigation and mobile readability
Academic Programs · Build · P0 · Visitor · page header and approved content · verify navigation and mobile readability
Individual Program Pages · Build · P0 · Visitor · page header and approved content · verify navigation and mobile readability
Admissions · Keep · P0 · Visitor · page header and approved content · verify navigation and mobile readability
Entry Requirements · Merge · P0 · Visitor · page header and approved content · verify navigation and mobile readability
Application Process · Merge · P0 · Visitor · page header and approved content · verify navigation and mobile readability
Tuition and Fees · Build · P0 · Visitor · page header and approved content · verify navigation and mobile readability
Scholarships · Defer · P2 · Visitor · page header and approved content · verify navigation and mobile readability
Student Life · Defer · P2 · Visitor · page header and approved content · verify navigation and mobile readability
News and Events · Defer · P2 · Visitor · page header and approved content · verify navigation and mobile readability
Frequently Asked Questions · Build · P0 · Visitor · page header and approved content · verify navigation and mobile readability
Contact · Keep · P0 · Visitor · page header and approved content · verify navigation and mobile readability
Apply Now · Merge · P0 · Visitor · page header and approved content · verify navigation and mobile readability
Privacy Notice · Build · P0 · Visitor · page header and approved content · verify navigation and mobile readability
Accessibility Statement · Build · P0 · Visitor · page header and approved content · verify navigation and mobile readability
Create Account · Build · P0 · Applicant · authenticated form or status view · load only owned data
Login · Build · P0 · Applicant · authenticated form or status view · load only owned data
Applicant Dashboard · Build · P0 · Applicant · authenticated form or status view · load only owned data
Start Application · Build · P0 · Applicant · authenticated form or status view · load only owned data
Continue Application · Build · P0 · Applicant · authenticated form or status view · load only owned data
Upload Documents · Build · P0 · Applicant · authenticated form or status view · load only owned data
Review Application · Build · P0 · Applicant · authenticated form or status view · load only owned data
Submit Application · Build · P0 · Applicant · authenticated form or status view · load only owned data
Track Application Status · Build · P0 · Applicant · authenticated form or status view · load only owned data
Admissions Decision · Build · P0 · Applicant · authenticated form or status view · load only owned data
Applicant Profile · Build · P0 · Applicant · authenticated form or status view · load only owned data
Staff Login · Keep · P0 · Staff · protected table or action · deny unauthorized access and log writes
Administrative Dashboard · Keep · P0 · Staff · protected table or action · deny unauthorized access and log writes
Application Management · Keep · P0 · Staff · protected table or action · deny unauthorized access and log writes
Applicant Search · Keep · P0 · Staff · protected table or action · deny unauthorized access and log writes
Document Review · Build · P0 · Staff · protected table or action · deny unauthorized access and log writes
Application Review · Build · P0 · Staff · protected table or action · deny unauthorized access and log writes
Admissions Decisions · Build · P0 · Staff · protected table or action · deny unauthorized access and log writes
Program Management · Build · P0 · Staff · protected table or action · deny unauthorized access and log writes
Staff Permissions · Build · P0 · Staff · protected table or action · deny unauthorized access and log writes
Reports · Defer · P2 · Staff · protected table or action · deny unauthorized access and log writes
Audit Logs · Build · P0 · Staff · protected table or action · deny unauthorized access and log writes
Student Dashboard · Defer · P2 · Student · enrolment and records · verify active membership
Course Registration · Defer · P2 · Student · enrolment and records · verify active membership
Academic Records · Defer · P2 · Student · enrolment and records · verify active membership
Class Schedule · Defer · P2 · Student · enrolment and records · verify active membership
Fee Statements · Defer · P2 · Student · enrolment and records · verify active membership
Announcements · Defer · P2 · Student · enrolment and records · verify active membership
Student Documents · Defer · P2 · Student · enrolment and records · verify active membership

# Backend Architecture

Keep server components reading through authorized query functions. Use server actions for login, logout and staff decisions with origin checks. JSON is useful for asynchronous draft saves, uploads and retries. Route handlers should parse bounded input, verify sessions, call a service and map typed failures. Recheck authorization beside data access because a layout cannot secure an API.

Place mutations in lib/admissions/service.ts. Validate an open offering inside the transaction. Commit the application, event and outbox row together. Retry delivery independently with backoff, a unique event key and operator visibility after repeated failures.

# Admissions Workflow

Browse programmes and entry rules → verify email → start or resume a draft → enter identity, school and results → choose offering → attach required evidence → review declaration → submit → receive reference. The server checks eligibility and ownership again. Replaying the same request returns its original receipt.

SUBMITTED → UNDER_REVIEW → MORE_INFORMATION_REQUIRED → UNDER_REVIEW → ACCEPTED or REJECTED. Permit a direct decision from review. A reviewer specifies missing fields and due date. A different authorized approver records a reason. Lock final states and route appeals to a documented manual process. Notify without sensitive details. An accepted applicant must confirm the offer before enrolment.

# Security and Privacy

Confirm the lawful basis, applicant notice, age and guardian requirements, processing locations and retention schedule with Zimbabwean privacy counsel. Record notice version. Offer correction, access and deletion channels. Separate marketing consent. Keep analytics off private pages and redact inquiry exceptions. Never put personal data in URLs or logs.

Require MFA for staff and review membership on departure. Verify Supabase claims and current privileges. Deny direct table access to anonymous clients, test RLS and constrain the Prisma DB role separately. Keep secrets server-side. Enforce TLS, secure cookies, CSRF defenses, CSP, request limits and login throttling. Quarantine uploads, verify bytes, scan and use short-lived owner-bound links.

On suspected exposure disable affected access, preserve restricted audit evidence, rotate compromised credentials, assess scope with the responsible officer and follow statutory notification deadlines. Test recovery and document corrective actions.

# Infrastructure

Local → Git review → isolated staging → approved production. Use separate DB URLs, public Supabase URL and publishable key per environment. Follow README setup with the lockfile, generate Prisma, lint, type-check, test and build. Apply reviewed migrations once using prisma migrate deploy. Smoke-test one synthetic submission and staff lookup before enabling intake. Roll back to a compatible build if errors rise.

Budget assumptions in USD per month for a small cohort, under 1,000 applications and 5 GB files. Local testing $0. Allow $10–25 for Node hosting, $20–35 for managed database and identity, $0–15 for email, monitoring and backups, plus $10–40 yearly for a domain. Total $30–75 monthly before tax and labour. Estimates only. Verify provider terms, availability and regional requirements. No purchases.

Alert on failed writes, queue age, auth errors and pool exhaustion. Proposed recovery targets are at most 24 hours lost and four hours to restore, pending approval. Encrypt nightly backups separately, include private objects, test restores quarterly and reconcile event counts before reopening.

# Scalability

At 1,000 applications with three 1 MB files each, expect roughly 3 GB before copies. A deadline surge of 300 submissions in ten minutes averages 0.5 writes per second. Test ten times that rate with synthetic records. Measure p95 latency and query plans before expanding.

Paginate staff lists first. Pool connections within database limits. Cache public catalogue pages with invalidation on closure. Never cache private responses publicly. If email dominates request time move the outbox consumer to a worker. If reporting slows writes isolate analytical reads. Split services only with independent ownership and measured contention.

# AI Roadmap

Start with a searchable FAQ approved by admissions. Include programme requirements, deadlines and how to recover a reference. Each answer needs a source, effective date and owner. For a later chat pilot, retrieve only current public excerpts and require citations. Escalate unknowns to the verified contact. Never give the model database access, applicant files or decision authority.

Compare search and AI on staff-labelled questions, outdated policies, prompt injection and privacy probes. Track factual accuracy, citation support, abstention, cost and latency. Require zero disclosures or invented eligibility decisions in the release suite. Disable generation on regressions. Report submitted counts by intake and median review time from events before considering forecasts. Suppress small cohorts.

# File Structure

Keep app for routes, components for reusable views, lib for policy and prisma for schema and migrations. Add tests alongside workflow boundaries.

lib/admissions.ts → lib/admissions/catalogue.ts · separate approved values from actions · medium import risk, retain a temporary re-export.
app/api/applications/route.ts → same handler plus lib/admissions/service.ts · isolate transactions · high risk, compare response contracts.
app/admin/(protected)/applications/page.tsx → page plus lib/admissions/queries.ts · authorize and paginate · medium risk, test filters.
components/application-form.tsx → wrapper and components/application/steps · preserve validation · high risk, compare submitted keys.
lib/site.ts → retain as branding boundary · low risk. Never hand-edit prisma/generated.

Existing system — Arrows show calls. InterestForm has no page caller. Contact success never reaches storage.

Initial release — One deployable application protects writes and records notification work in the same transaction.

Growth — Add the worker when retries interfere with requests. Reports can tolerate replica delay.

Frontend — Next renders HTML from TSX. Interactive islands supply browser JavaScript.

Backend — A thin handler translates HTTP errors. The service owns eligibility and transactions.

Application sequence — Read left to right in time. Skip uploads if policy permits. A correction requires another review.

Entity relationships — Each arrow means one parent to zero or many children except Decision and Enrolment, limited to one per application. Keys appear in the explorer and database section.

Authorization — Verify the session before checking ownership or staff permissions on every operation.

Delivery — Promote the same tested revision. Keep synthetic staging data isolated from production.

Sitemap — Public routes share the root layout. Private navigation depends on identity.

Data lifecycle — Archive only when necessary. Apply deletion records again after restores.
