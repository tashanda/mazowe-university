# Mazowe College

## Machine learning demo

[Model card and evaluation](ai/README.md) · [Interactive demo screenshot](docs/images/guide-lab.png) · [Python training](ai/train.py) · [TypeScript inference](lib/guide/predict.ts)

Open **/guide-lab** to explore the browser-based admissions guide. On 32 synthetic held-out questions within scope, the linear SVM pipeline routed 27 correctly compared with 22 for the earlier Naive Bayes guide. The lab also shows where the system fails and when it refers questions to staff.

## Admissions platform

[Desktop preview](docs/images/home.png) · [Mobile preview](docs/images/mobile.png) · [Delivery guide](docs/DELIVERY.md) · [Release checks](docs/RELEASE.md)

![Mazowe College public homepage](docs/images/home.png)

Applicants can save drafts, submit an application and respond to staff requests. Staff manage the intake, review cases and publish decisions. The private demo keeps applications closed. The diagram shows the intended delivery path once cloud access is configured.

```mermaid
flowchart LR
    PR[Pull request] --> Test[PostgreSQL and Playwright]
    PR --> Image[Docker preview checks]
    Test --> Gate{Main and delivery enabled}
    Image --> Gate
    Gate -->|GitHub OIDC| WIF[Google Workload Identity Federation]
    WIF --> Registry[Artifact Registry]
    Registry --> Run[Private Cloud Run preview]
```

Next.js 16 App Router, React 19, Tailwind, PostgreSQL, Prisma 7 and Supabase Auth. This branch extends the former Mazowe University site. The public site describes a proposed institution. Intake starts closed.

## Operator guide

- Open /admin/login with a staff account. Use /admin/homepage to edit the headline and introduction and /admin/intake for approved offerings, admission rules, contact email and privacy text. Saving a privacy notice enables enquiries. Check a verified staff member is monitoring them before publication.
- /apply handles new and returning applicants by verified email code. It supports one August 2027 record per account, manual draft saving, review, a receipt, messages, replies and offer confirmation. /privacy displays the staff-authored notice.
- /admin/applications supports search, filters and review. Start review before requesting information or posting a final decision. All messages are applicant-visible. An applicant reply returns the case to review. Final decisions are locked. Offer confirmation records intent only. /admin/inquiries tracks follow-up.
- Ask Mazowe runs a local linear support vector machine against fixed FAQ answers in lib/guide/guidance.json. It has no access to application data. Review answers and proposed programmes before launch.

## Setup

Use Node 24 and pnpm with the committed lockfile. Copy .env.example into .env.local for Next and supply the same DATABASE_URL to the Prisma CLI via the shell. Use a dedicated database per environment. Never commit secrets.

    pnpm install --frozen-lockfile
    pnpm exec prisma generate
    pnpm exec prisma migrate deploy
    pnpm dev

Back up any existing database first. Migrations add tables and nullable ownership. Earlier submissions are intentionally unlinked and kept read-only until staff verify ownership. Row-level security denies client table access. Use an appropriately scoped server database connection with access to these tables. Check role grants in staging before migration.

## Before opening

1. Obtain written approval for the name, qualifications, programme and level combinations, eligibility, fees, dates, minor safeguards, retention, legal basis and privacy notice. The inherited catalogue supports only associate and bachelor levels and one proposed intake. If approval differs, update lib/admissions.ts, validation, Prisma enums and migrations first.
2. Use managed Postgres and Supabase Auth with separate staging and production projects. Configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY at build and runtime. Configure verified sender SMTP and email signup. Both confirmation and magic link templates must include {{ .Token }} for the code screen. Test with a new and a returning inbox. Restrict redirect origins.
3. Create confirmed staff accounts through trusted administration. Assign app_metadata.role = admin only via trusted server administration. Staff use password login. This version has a single staff role with decision and publishing authority. Limit access to authorized decision makers. Enforce staff MFA through a protected identity gateway before handling records. Test revocation.
4. Use HTTPS hosting for Next with environment secrets, restricted logs, edge request limits, abuse monitoring, and encrypted backups. Verify restoration, privacy procedures and staff responsibilities. Avoid logging search queries. Run pnpm run lint, pnpm exec tsc --noEmit, pnpm build and pnpm start. Test on staging with fictional records.
5. Verify sign-in, receipt, private status, update and reply, final decision, enquiries, rejected access, closed intake and mobile navigation. Confirm a person monitors both queues. Publish approved settings and enable intake only after sign-off. To stop new submissions uncheck the intake switch. Existing applicants retain status access. Roll back only to code that respects closure or block writes at the host first.

## Scope

Updates are visible inside the portal. Email codes are for authentication. Automated decision emails, document handling, tuition, registration, separate review and approval roles, retention automation and a student records system remain outside this release. Do not ask for uploads or documents through enquiry forms.

## Local regression test

Use an isolated disposable PostgreSQL database with migrations applied. Never point this test at real services. The fixture simulates identity for any supplied test email. It must only run on loopback. With Python Playwright and Chromium installed, run these commands in separate terminals. Supply the disposable DATABASE_URL to the second terminal. Discard the test build afterwards because Next embeds public settings.

    node tests/auth-fixture.cjs

    NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:5559 NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=local-test-only pnpm exec next dev -H 127.0.0.1 -p 3100

    python tests/portal.py

The offline engineering plan is docs/mazowe-college-system-design.html. Its audit describes commit f72c4fd before this branch. The roadmap describes design goals, not release certification. Regenerate with python3 docs/render.py in a Git checkout containing that revision. See docs/RELEASE.md for the current verification record.
