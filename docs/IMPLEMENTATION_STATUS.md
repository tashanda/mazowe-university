# Executive Summary

Keep the Next.js application. First prove that a single approved offering can move from submission to a recorded human decision. A receipt is evidence of a write, never an offer of admission.

Baseline audit before implementation · See docs/RELEASE.md for the subsequent admissions branch. Institutional review pending. Do not invite applicants based on the open badge. Approval, support contacts, a tested database, staff access and recovery remain unverified.

# Testing Strategy

Use unit tests for Zod leap dates, invalid years, enum boundaries and transition rules. Integration tests should run migrations on an empty and an upgraded test database. Assert duplicate retries, rollback on event failure, foreign-owner denial, rejected uploads and safe mail retries.

End-to-end · On a slow mobile connection, save a draft, disconnect, resume, submit twice and verify one receipt. Have a reviewer request evidence and an approver decide. Confirm the applicant sees only their decision. Test logout, expired sessions and back navigation. Check screen reader announcements, keyboard traps, contrast, zoom and touch targets. Rehearse outage recovery before release.

Isolated source copy · frozen pnpm install, ESLint, tsc --noEmit and Next production build passed. All eight public routes returned HTTP 200 in development. Both POST endpoints returned 503 without DB configuration. No real records used. Database writes, deployed environment, staff login, browser accessibility and recovery remain unverified.
