# Technical Decisions

Proposed decisions for review. Expand each record for alternatives and failure signals.

ADR-01 · Proposed · Why a modular monolith?

Engineering Explanation
Context — One developer operates the public site and staff console.
Decision — Keep admissions as an internal service in Next.
Alternative — Separate API and SPA
Consequences — One release is simpler but can affect all pages.
Revisit when — Independent teams or sustained resource contention

ADR-02 · Proposed · Why relational storage?

Engineering Explanation
Context — Offers and decisions must reference real applications.
Decision — Use PostgreSQL foreign keys and transactions.
Alternative — Document store
Consequences — Constraints prevent orphan decisions but schema changes need migrations.
Revisit when — Analytical scans start blocking writes

ADR-03 · Proposed · How do retries avoid duplicates?

Engineering Explanation
Context — A phone may disconnect after commit.
Decision — Use a unique retry key tied to owner and payload.
Alternative — Disable the submit button alone
Consequences — Concurrent writes converge on one row but keys must survive reloads.
Revisit when — Multiple devices create separate drafts

ADR-04 · Proposed · What if mail fails?

Engineering Explanation
Context — A receipt must survive delivery failure.
Decision — Commit a pending notification with the decision.
Alternative — Send inline
Consequences — Retries survive outages but consumers must deduplicate.
Revisit when — Queue age exceeds the service target

ADR-05 · Proposed · Who may read documents?

Engineering Explanation
Context — An opaque reference can be forwarded.
Decision — Verify owner or assigned reviewer before minting short links.
Alternative — Public URLs
Consequences — Private access adds latency and leaked links work until expiry.
Revisit when — Immediate revocation becomes mandatory

ADR-06 · Proposed · How should chat be evaluated?

Engineering Explanation
Context — Incorrect requirements could exclude candidates.
Decision — Compare sourced answers to an approved FAQ baseline.
Alternative — Unrestricted generation
Consequences — Abstention protects applicants but increases staff workload.
Revisit when — Policy changes or evidence of unsupported claims
