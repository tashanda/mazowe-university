import type { Metadata } from 'next'
import { ClipboardCheck, FileText, Send } from 'lucide-react'
import { ActionLink } from '@/components/action-link'
import { PageHeader } from '@/components/page-header'
import { Section } from '@/components/section'
import { SectionHeading } from '@/components/section-heading'
import { StatusBadge } from '@/components/status-badge'

export const metadata: Metadata = {
  title: 'Admissions',
  description: 'Check admissions requirements and intake availability at Mazowe College.',
}

const steps = [
  { icon: FileText, title: 'Prepare your information', description: 'Gather your personal, contact, education, and academic-results information before starting.' },
  { icon: Send, title: 'Submit your application', description: 'Complete the online application and confirm that the information supplied is accurate.' },
  { icon: ClipboardCheck, title: 'Application review', description: 'The admissions team will review submitted applications and communicate future requirements or decisions.' },
]

export default function AdmissionsPage() {
  return (
    <>
      <PageHeader
        badge="Prospective students"
        eyebrow="Admissions"
        title="Applying to Mazowe College"
        description="August 2027 is the proposed first intake. Check the applicant portal for current availability and entry requirements."
      />
      <Section>
        <SectionHeading
          eyebrow="Application process"
          title="A clear path from application to review"
          description="Submit one complete and accurate application. Keep your results available. Staff may request additional information in the portal."
        />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-4 rounded-lg border border-border bg-card p-7">
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-md bg-primary/10 text-primary"><step.icon className="size-6" aria-hidden="true" /></span>
                <span className="font-serif text-3xl font-semibold text-border">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="text-lg font-semibold tracking-tight">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section className="border-t border-border bg-secondary/30">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <StatusBadge tone="green">Proposed · August 2027</StatusBadge>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight">Start your formal application</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
              Mazowe College remains a proposed institution progressing through development and regulatory processes. Only offerings listed as open in the portal are accepting applications.
            </p>
          </div>
          <ActionLink href="/apply" variant="primary" size="lg">Applicant portal</ActionLink>
        </div>
      </Section>
    </>
  )
}
