import Link from 'next/link'
import { ApplicationForm } from '@/components/application-form'
import { PortalLogin } from '@/components/portal-login'
import { connected, intake, viewer } from '@/lib/portal'
import { prisma } from '@/lib/prisma'
import { applicationStatusLabels, studyLevelLabels } from '@/lib/admissions'
import { signOut, reply } from './actions'
export const dynamic = 'force-dynamic'
export const metadata = { title: 'Applicant portal', robots: { index: false } }
export default async function Apply({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const [settings, user, params] = await Promise.all([intake(), viewer(), searchParams])
  const application = user
    ? await prisma.application.findUnique({
        where: { owner: user.id },
        include: { events: { orderBy: { createdAt: 'asc' } } },
      })
    : null
  const draft = user && !application ? await prisma.draft.findUnique({ where: { owner: user.id } }) : null
  const open = connected && settings?.open
  return (
    <div className="mx-auto max-w-4xl px-5 py-12 space-y-8">
      <div className="bg-primary text-primary-foreground rounded-2xl p-7 sm:p-10 space-y-3">
        <p className="uppercase text-xs tracking-widest">Mazowe College / Admissions</p>
        <h1 className="text-4xl">Applicant portal</h1>
        <p>
          {open
            ? 'August 2027 · Applications open'
            : 'New applications are closed. August 2027 is the proposed intake.'}
        </p>
      </div>
      {user && (
        <form action={signOut} className="flex flex-wrap justify-between gap-3">
          <span>{user.email}</span>
          <button className="underline">Sign out</button>
        </form>
      )}
      {params.error && (
        <p role="alert">Unable to record your response. Check the current status and try again.</p>
      )}
      {application ? (
        <section className="portal">
          <article>
            <p>Reference · {application.id}</p>
            <h2 className="text-3xl my-3">{applicationStatusLabels[application.status]}</h2>
            {application.program} · {studyLevelLabels[application.studyLevel]}
            {application.offerConfirmed && <p>Offer confirmed. Await enrolment instructions.</p>}
          </article>
          <h2 className="text-2xl">Updates</h2>
          {application.events.map((event) => (
            <article key={event.id}>
              <strong>
                {event.createdAt.toISOString().slice(0, 10)} · {applicationStatusLabels[event.status]}
              </strong>
              <p className="whitespace-pre-line">{event.message}</p>
            </article>
          ))}
          {application.status === 'MORE_INFORMATION_REQUIRED' && (
            <form action={reply} className="portal">
              <input type="hidden" name="id" value={application.id} />
              <label>
                Respond to admissions
                <textarea name="message" required maxLength={3000} />
              </label>
              <button>Send response for review</button>
            </form>
          )}
          {application.status === 'ACCEPTED' && !application.offerConfirmed && (
            <form action={reply}>
              <input type="hidden" name="id" value={application.id} />
              <button name="confirm" value="yes">
                Confirm my offer
              </button>
            </form>
          )}
        </section>
      ) : (
        <>
          {open && (
            <article className="rounded-xl border p-6 space-y-4">
              <h2 className="text-2xl">Entry requirements</h2>
              <p className="whitespace-pre-line">{settings.requirements}</p>
              <ul className="list-disc pl-5">
                {settings.offerings.map((x) => (
                  <li key={x}>{x.replace('|', ' · ')}</li>
                ))}
              </ul>
            </article>
          )}
          <p>
            Read our{' '}
            <Link className="underline" href="/privacy">
              privacy notice
            </Link>{' '}
            before sharing information. Check this portal for updates and decisions.
          </p>
          {!user && connected && settings?.privacy ? (
            <PortalLogin />
          ) : user && open ? (
            <ApplicationForm
              email={user.email}
              offerings={settings.offerings}
              draft={draft?.answers as Record<string, string> | undefined}
            />
          ) : (
            <Link className="underline" href="/academics">
              Explore planned programmes →
            </Link>
          )}
        </>
      )}
      {settings?.email && (
        <p>
          Admissions ·{' '}
          <a className="underline" href={'mailto:' + settings.email}>
            {settings.email}
          </a>
        </p>
      )}
    </div>
  )
}
