# Repository Audit

Baseline tashanda/mazowe-university · main · f72c4fd · 93 tracked files. Counts use page.tsx routes and TSX modules under components, excluding framework layouts, generated Prisma bindings and images. The separate platform repository reported size zero. README documents setup but understates application support. No repository CI workflow, hosting manifest or test script found.

• The contact handler acknowledges unsaved messages.
• Open application language conflicts with the unused interest receipt and unverified approvals.
• No owner-bound recovery or unique retry key protects repeated submissions.
• Staff can inspect applications but cannot record a decision or its history in this code.
• The build can ignore TypeScript errors and the repository contains no automated test suite.

app/about/page.tsx · metadata AboutPage · Improve · Review university wording and use the approved identity. · next, lucide-react, @/components/page-header, @/components/section, @/components/section-heading, @/components/feature-split, @/components/cta-section, @/components/status-badge

app/academics/page.tsx · metadata AcademicsPage · Improve · Review university wording and use the approved identity. · next, lucide-react, @/components/page-header, @/components/section, @/components/section-heading, @/components/status-badge, @/components/cta-section

app/admin/(protected)/applications/[id]/page.tsx · dynamic AdminApplicationDetailPage · Improve · Review university wording and use the approved identity. · next/link, next/navigation, @/lib/prisma, @/lib/admissions

app/admin/(protected)/applications/page.tsx · dynamic AdminApplicationsPage · Refactor · Extract the unbounded list query and paginate. · next/link, @/prisma/generated/prisma/client, @/lib/prisma, @/lib/admissions

app/admin/(protected)/inquiries/page.tsx · dynamic AdminInquiriesPage · Refactor · Extract the unbounded list query and paginate. · next/link, @/lib/prisma

app/admin/(protected)/page.tsx · AdminPage · Improve · Review university wording and use the approved identity. · next/link, ../actions

app/admin/login/page.tsx · AdminLoginPage · Improve · Review university wording and use the approved identity. · next/navigation, @/lib/supabase/authorization, ./actions

app/admissions/page.tsx · metadata AdmissionsPage · Improve · Review university wording and use the approved identity. · next, lucide-react, @/components/action-link, @/components/page-header, @/components/section, @/components/section-heading, @/components/status-badge

app/apply/page.tsx · metadata ApplyPage · Improve · Review university wording and use the approved identity. · next, @/components/application-form, @/components/page-header, @/components/section

app/community/page.tsx · metadata CommunityPage · Improve · Review university wording and use the approved identity. · next, lucide-react, @/components/page-header, @/components/section, @/components/section-heading, @/components/feature-split, @/components/status-badge, @/components/cta-section

app/contact/page.tsx · metadata ContactPage · Improve · Review university wording and use the approved identity. · next, lucide-react, @/components/page-header, @/components/section, @/components/section-heading, @/components/status-badge, @/components/contact-form, @/lib/site

app/page.tsx · HomePage · Keep · Preserve the shared implementation and cover its callers in regression tests. · @/components/home/home-hero, @/components/home/home-pillars, @/components/home/home-focus, @/components/home/home-technology, @/components/home/home-academics-preview, @/components/home/home-roadmap, @/components/cta-section

app/research/page.tsx · metadata ResearchPage · Improve · Review university wording and use the approved identity. · next, lucide-react, @/components/page-header, @/components/section, @/components/section-heading, @/components/feature-split, @/components/status-badge, @/components/cta-section

components/action-link.tsx · ActionLink · Keep · Preserve the shared implementation and cover its callers in regression tests. · next/link, class-variance-authority, @/lib/utils

components/application-form.tsx · ApplicationForm · Improve · Retain the receipt and add review and retry recovery. · react, lucide-react, @/lib/admissions, @/lib/validation/application

components/brand-mark.tsx · BrandMark · Improve · Review university wording and use the approved identity. · next/link, lucide-react, @/lib/utils, @/lib/site

components/contact-form.tsx · ContactForm · Replace · Broken submission handler only sets local state. Keep the layout. · react, lucide-react, @/lib/utils

components/cta-section.tsx · CtaSection · Improve · Review university wording and use the approved identity. · @/components/action-link

components/feature-split.tsx · FeatureSplit · Keep · Preserve the shared implementation and cover its callers in regression tests. · next/image, lucide-react, @/lib/utils, @/components/action-link, @/components/section-heading

components/home/home-academics-preview.tsx · HomeAcademicsPreview · Keep · Preserve the shared implementation and cover its callers in regression tests. · lucide-react, @/components/section-heading, @/components/action-link, @/components/status-badge

components/home/home-focus.tsx · HomeFocus · Improve · Review university wording and use the approved identity. · @/components/feature-split

components/home/home-hero.tsx · HomeHero · Improve · Review university wording and use the approved identity. · next/image, lucide-react, @/components/action-link, @/components/status-badge

components/home/home-pillars.tsx · HomePillars · Improve · Review university wording and use the approved identity. · lucide-react, @/components/section-heading

components/home/home-roadmap.tsx · HomeRoadmap · Improve · Review university wording and use the approved identity. · next/image, @/components/section-heading, @/components/status-badge

components/home/home-technology.tsx · HomeTechnology · Improve · Review university wording and use the approved identity. · lucide-react, @/components/section-heading

components/interest-form.tsx · InterestForm · Refactor · No page imports this form. Resolve its conflicting closed message before reuse. · react, lucide-react, @/lib/utils, @/lib/validation/inquiry

components/page-header.tsx · PageHeader · Keep · Preserve the shared implementation and cover its callers in regression tests. · @/components/status-badge

components/section-heading.tsx · SectionHeading · Keep · Preserve the shared implementation and cover its callers in regression tests. · @/lib/utils

components/section.tsx · Section · Keep · Preserve the shared implementation and cover its callers in regression tests. · @/lib/utils

components/site-footer.tsx · SiteFooter · Improve · Review university wording and use the approved identity. · next/link, lucide-react, @/components/brand-mark, @/lib/site

components/site-header.tsx · SiteHeader · Keep · Preserve the shared implementation and cover its callers in regression tests. · react, next/link, next/navigation, lucide-react, @/lib/utils, @/lib/site, @/components/brand-mark, @/components/action-link

components/status-badge.tsx · StatusBadge · Keep · Preserve the shared implementation and cover its callers in regression tests. · @/lib/utils

components/ui/button.tsx · button · Keep · Preserve the shared implementation and cover its callers in regression tests. · @base-ui/react/button, class-variance-authority, @/lib/utils

app/admin/(protected)/layout.tsx · ProtectedAdminLayout · Keep · Preserve the shared implementation and cover its callers in regression tests. · react, @/lib/supabase/authorization

app/admin/actions.ts · logout · Keep · Preserve the shared implementation and cover its callers in regression tests. · next/navigation, @/lib/supabase/server

app/admin/login/actions.ts · login · Keep · Preserve the shared implementation and cover its callers in regression tests. · next/navigation, @/lib/supabase/server, @/lib/supabase/authorization

app/api/applications/route.ts · POST · Improve · Bound the body and rate before parsing. · next/server, @/lib/prisma, @/lib/validation/application

app/api/inquiries/route.ts · POST · Improve · Bound the body and rate before parsing. · next/server, @/lib/validation/inquiry, @/lib/prisma

app/globals.css · Theme and document defaults · Keep · Preserve the shared implementation and cover its callers in regression tests. · Local definitions

app/layout.tsx · metadata viewport RootLayout · Improve · Review university wording and use the approved identity. · @vercel/analytics/next, next, next/font/google, @/components/site-header, @/components/site-footer

lib/admissions.ts · applicationPrograms studyLevels studyLevelLabels intendedIntakes intendedIntakeLabels applicationStatuses applicationStatusLabels · Refactor · Move fixed intake values into approved offerings. · Local definitions

lib/prisma.ts · prisma · Keep · Preserve the shared implementation and cover its callers in regression tests. · ../prisma/generated/prisma/client, @prisma/adapter-pg

lib/site.ts · siteConfig mainNav · Improve · Review university wording and use the approved identity. · Local definitions

lib/supabase/authorization.ts · hasAdminRole getAdminAuthState requireAdmin · Keep · Preserve the shared implementation and cover its callers in regression tests. · next/navigation, @/lib/supabase/server

lib/supabase/client.ts · createClient · Keep · Preserve the shared implementation and cover its callers in regression tests. · @supabase/ssr

lib/supabase/proxy.ts · updateSession · Keep · Preserve the shared implementation and cover its callers in regression tests. · @supabase/ssr, next/server, @/lib/supabase/authorization

lib/supabase/server.ts · createClient · Keep · Preserve the shared implementation and cover its callers in regression tests. · @supabase/ssr, next/headers

lib/utils.ts · cn · Keep · Preserve the shared implementation and cover its callers in regression tests. · clsx, tailwind-merge

lib/validation/application.ts · ApplicationSchema · Keep · Preserve the shared implementation and cover its callers in regression tests. · zod, @/lib/admissions

lib/validation/inquiry.ts · interests InquirySchema · Improve · Trim names and bound phone and email. · zod

prisma/schema.prisma · Persist inquiries and applications · Keep · Preserve the shared implementation and cover its callers in regression tests. · Local definitions

proxy.ts · proxy config · Keep · Preserve the shared implementation and cover its callers in regression tests. · next/server, @/lib/supabase/proxy
