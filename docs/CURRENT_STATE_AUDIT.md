# Repository Audit

Baseline tashanda/mazowe-university · main · f72c4fd · 93 tracked files. Counts use page.tsx routes and TSX modules under components, excluding framework layouts, generated Prisma bindings and images. The separate platform repository reported size zero. README documents setup but understates application support. No repository CI workflow, hosting manifest or test script found.

• The contact handler acknowledges unsaved messages.
• Open application language conflicts with the unused interest receipt and unverified approvals.
• No owner-bound recovery or unique retry key protects repeated submissions.
• Staff can inspect applications but cannot record a decision or its history in this code.
• The build can ignore TypeScript errors and the repository contains no automated test suite.

# Existing Architecture

Next 16 App Router renders eight public routes, staff login and four protected pages. Root layout adds navigation, a skip link, footer and production analytics. The admin proxy refreshes cookies and redirects. The protected layout repeats the admin claim check. Login uses Supabase password authentication and logout is a server action. Staff can filter applications by query, level, programme and status and open details.

The two JSON handlers validate with Zod and write via PrismaPg. The generated client is checked in. Two SQL migrations introduce separate Inquiry and Application records. The reference shown after submit is the row ID. No link between these tables is enforced.
