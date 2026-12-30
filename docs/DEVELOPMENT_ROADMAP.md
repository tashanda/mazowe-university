# Development Roadmap

Priority follows dependencies. Estimates exclude institutional waiting time. Every task requires reviewed changes, privacy and access checks, keyboard and mobile checks where relevant, passing regression tests and evidence of its acceptance condition. Progress is your local checklist, independent of verified repository status.

Milestone estimates · cumulative developer hours
Public review · 37
Public launch after build checks · 43
Internal admissions test · 120
Staff acceptance · 153
Real applicants after release rehearsal · 177
Initial release · 177
All optional work · 249

Initial release in weeks · optimistic 75% / realistic / conservative 150%
5 h/week · 27 / 36 / 54
10 h/week · 14 / 18 / 27
15 h/week · 9 / 12 / 18

Edit docs/roadmap.json first, preserve IDs, then run python3 docs/render.py from the baseline checkout to regenerate the embedded data and Markdown. Export progress before moving the file. Import only your own checklist.

## MZC-001 Trace intake and decision paths

MZC-001 · 0 · Discovery and architecture · Trace intake and decision paths · 4 · docs · Match routes to migrations and mark untested services · P0 · [] · Moderate · Git and Markdown · Assuming live access · README and source

## MZC-002 Secure institutional approval

MZC-002 · 0 · Discovery and architecture · Secure institutional approval · 4 · docs · Record signed name, intake, eligibility and data policy · P0 · ['MZC-001'] · Moderate · Git and Markdown · Assuming live access · README and source

## MZC-003 Centralize identity and contacts

MZC-003 · 1 · College rebranding · Centralize identity and contacts · 5 · lib/site.ts · Verify the mailbox and remove placeholder phone · P0 · ['MZC-002'] · Moderate · TypeScript and Next · Misleading credentials · siteConfig

## MZC-004 Review every brand occurrence

MZC-004 · 1 · College rebranding · Review every brand occurrence · 6 · app/layout.tsx, components · Check metadata, icons and accessible names against approved wording · P0 · ['MZC-003'] · Moderate · TypeScript and Next · Misleading credentials · siteConfig

## MZC-005 Unify intake availability

MZC-005 · 2 · Public website · Unify intake availability · 5 · app/admissions, lib/admissions.ts · Closed intake hides the CTA and rejects direct POST · P0 · ['MZC-004'] · Moderate · React and Tailwind · Lost messages · PageHeader and Section

## MZC-006 Persist contact requests

MZC-006 · 2 · Public website · Persist contact requests · 7 · components/contact-form.tsx · Simulate a failed write and ensure no receipt appears · P0 · ['MZC-005'] · Moderate · React and Tailwind · Lost messages · PageHeader and Section

## MZC-007 Reduce image transfer and check navigation

MZC-007 · 2 · Public website · Reduce image transfer and check navigation · 6 · public/images, next.config.mjs · Test 360px keyboard flow and measure hero bytes · P0 · ['MZC-006'] · Moderate · React and Tailwind · Lost messages · PageHeader and Section

## MZC-008 Enforce type checks and build

MZC-008 · 3 · Database foundation · Enforce type checks and build · 6 · next.config.mjs, .github/workflows · A deliberate type error blocks a test branch · P0 · ['MZC-007'] · Moderate · Postgres, Prisma and Zod · Duplicate or orphaned rows · Existing migrations

## MZC-009 Introduce approved offerings and ownership

MZC-009 · 3 · Database foundation · Introduce approved offerings and ownership · 9 · prisma/schema.prisma · Migrate a copy with historical rows and reconcile counts · P0 · ['MZC-008'] · High · Postgres, Prisma and Zod · Duplicate or orphaned rows · Existing migrations

## MZC-010 Make submissions retry safe

MZC-010 · 3 · Database foundation · Make submissions retry safe · 8 · app/api/applications · Two concurrent retries produce one reference · P0 · ['MZC-009'] · Moderate · Postgres, Prisma and Zod · Duplicate or orphaned rows · Existing migrations

## MZC-011 Limit abuse and redact errors

MZC-011 · 3 · Database foundation · Limit abuse and redact errors · 8 · app/api, lib/validation · Oversized input fails before parsing and logs contain no applicant fields · P0 · ['MZC-010'] · Moderate · Postgres, Prisma and Zod · Duplicate or orphaned rows · Existing migrations

## MZC-012 Verify applicant sessions and recovery

MZC-012 · 4 · Applicant accounts and admissions · Verify applicant sessions and recovery · 12 · lib/supabase, app/applicant · Another user cannot open a saved draft · P0 · ['MZC-011'] · High · Supabase SSR and React · Cross-account disclosure · ApplicationSchema

## MZC-013 Save drafts and review answers

MZC-013 · 4 · Applicant accounts and admissions · Save drafts and review answers · 14 · components/application-form.tsx · Refresh mid-form and compare the final snapshot · P0 · ['MZC-012'] · High · Supabase SSR and React · Cross-account disclosure · ApplicationSchema

## MZC-014 Quarantine private evidence if required

MZC-014 · 4 · Applicant accounts and admissions · Quarantine private evidence if required · 16 · app/api/documents · Reject disguised files and expired download links · P0 · ['MZC-013'] · High · Supabase SSR and React · Cross-account disclosure · ApplicationSchema

## MZC-015 Publish receipts and track delivery

MZC-015 · 4 · Applicant accounts and admissions · Publish receipts and track delivery · 10 · app/applicant, lib/notifications · Disconnect mail and still recover the receipt after sign-in · P0 · ['MZC-014'] · High · Supabase SSR and React · Cross-account disclosure · ApplicationSchema

## MZC-016 Separate reviewer and approver permissions

MZC-016 · 5 · Staff portal · Separate reviewer and approver permissions · 9 · app/admin, lib/supabase · Exercise each role against direct requests · P0 · ['MZC-015'] · High · Next server actions and Prisma · Unauthorized decisions · Admin filters

## MZC-017 Record decisions and immutable events

MZC-017 · 5 · Staff portal · Record decisions and immutable events · 10 · app/admin, prisma · Race two decisions and accept exactly one · P0 · ['MZC-016'] · High · Next server actions and Prisma · Unauthorized decisions · Admin filters

## MZC-018 Request and receive corrections

MZC-018 · 5 · Staff portal · Request and receive corrections · 8 · app/admin, app/applicant · Only requested fields reopen and the original survives · P0 · ['MZC-017'] · Moderate · Next server actions and Prisma · Unauthorized decisions · Admin filters

## MZC-019 Paginate queues and assign cases

MZC-019 · 5 · Staff portal · Paginate queues and assign cases · 6 · app/admin · Traverse equal timestamps without duplicates · P0 · ['MZC-018'] · Moderate · Next server actions and Prisma · Unauthorized decisions · Admin filters

## MZC-020 Rehearse restore and retention

MZC-020 · 6 · Production readiness · Rehearse restore and retention · 8 · docs, prisma · Restore encrypted backup into isolation and verify counts · P0 · ['MZC-019'] · Moderate · Chromium and Postgres · Data loss · Existing application flow

## MZC-021 Run accessibility, privacy and peak tests

MZC-021 · 6 · Production readiness · Run accessibility, privacy and peak tests · 10 · tests, app · Staff complete synthetic case on mobile with no access leaks · P0 · ['MZC-020'] · High · Chromium and Postgres · Data loss · Existing application flow

## MZC-022 Practice release and rollback

MZC-022 · 6 · Production readiness · Practice release and rollback · 6 · docs, deployment · Disable intake during outage and replay pending notices once · P0 · ['MZC-021'] · Moderate · Chromium and Postgres · Data loss · Existing application flow

## MZC-023 Count applications by intake

MZC-023 · 7 · Analytics · Count applications by intake · 8 · app/admin/reports · Totals match SQL and small groups stay suppressed · P1 · ['MZC-022'] · Moderate · SQL · Reidentification · Application dates

## MZC-024 Measure review delays

MZC-024 · 7 · Analytics · Measure review delays · 8 · app/admin/reports · Compare event intervals to hand-calculated cases · P1 · ['MZC-023'] · Moderate · SQL · Reidentification · Application dates

## MZC-025 Convert accepted offers to enrolments

MZC-025 · 8 · Student services · Convert accepted offers to enrolments · 16 · app/student, prisma · Reject duplicate or unaccepted enrolments · P2 · ['MZC-022'] · High · React and Prisma · Wrong student mapping · Application ID

## MZC-026 Expose academic records

MZC-026 · 8 · Student services · Expose academic records · 18 · app/student · Other students cannot retrieve grades · P2 · ['MZC-025'] · High · React and Prisma · Wrong student mapping · Application ID

## MZC-027 Publish approved searchable FAQ

MZC-027 · 9 · AI assistance · Publish approved searchable FAQ · 8 · lib/faq, components · Each answer links to a current policy and unknowns escalate · P2 · ['MZC-022'] · Moderate · TypeScript and retrieval · Invented policy · Admissions copy

## MZC-028 Evaluate an optional grounded chatbot

MZC-028 · 9 · AI assistance · Evaluate an optional grounded chatbot · 14 · app/api/chat · Block personal queries and compare citations to staff answers · P2 · ['MZC-027'] · High · TypeScript and retrieval · Invented policy · Admissions copy
