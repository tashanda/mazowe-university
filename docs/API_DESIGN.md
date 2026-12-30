# API Documentation

Existing public POST /api/applications accepts ApplicationSchema JSON with confirmedAccuracy true. Returns 201 with ok and id. POST /api/inquiries takes firstName, lastName, email, interest and optional phone and message. Returns 200 with ok and id. Both return 400 malformed, 422 field errors, 503 missing DB config or 500 write failure. Never expose database diagnostics.

Proposed contract · JSON over HTTPS. Use 401 absent session, 403 denied role, 404 inaccessible object, 409 stale version or closed offering, 413 size and 429 quota. Return a correlation ID.
GET /programmes — public server page lists approved offerings.
POST auth actions — sign up, verify, sign in, recover, sign out via Supabase with allowlisted redirects and neutral recovery responses.
POST /api/drafts — owner sends offeringId, receives 201 id and version. PATCH /api/drafts/:id — owner sends version and changed fields, receives incremented version.
POST /api/drafts/:id/documents — owner supplies type and size for short private upload grant. Scan before attachment.
POST /api/applications — extend with draftId and Idempotency-Key. Reject key reuse with different payload. GET /applicant/:id — owner views status and notices.
POST review action — reviewer sends version and requested fields. POST decision action — approver supplies outcome and reason. Return new status after commit. Internal delivery job consumes pending events. GET /admin/reports — authorized aggregates only.
