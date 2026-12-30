import { choices, intake, viewer } from '@/lib/portal'
import { requireAdmin } from '@/lib/supabase/authorization'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import { z } from 'zod'
import Link from 'next/link'
async function save(form: FormData) {
  'use server'
  const user = await viewer()
  if (!user?.admin) redirect('/admin/login')
  const open = form.has('open')
  const offerings = choices.filter((c) => form.getAll('offerings').includes(c))
  const fields = z
    .object({
      email: z.string().trim().email().max(320).or(z.literal('')),
      requirements: z.string().trim().max(5000),
      privacy: z.string().trim().max(10000),
    })
    .safeParse(Object.fromEntries(form))
  if (
    !fields.success ||
    (open &&
      (!offerings.length ||
        !fields.data.email ||
        !fields.data.requirements ||
        !fields.data.privacy ||
        !form.has('approved')))
  )
    redirect('/admin/intake?error=1')
  const data = { ...fields.data, open, offerings, updatedBy: user.id }
  await prisma.intake.upsert({
    where: { id: 'AUGUST_2027' },
    create: { id: 'AUGUST_2027', ...data },
    update: data,
  })
  redirect('/admin/intake?saved=1')
}
export default async function IntakePage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>
}) {
  await requireAdmin()
  const current = await intake(),
    params = await searchParams
  return (
    <section className="mx-auto max-w-4xl py-12 px-5 space-y-6">
      <Link href="/admin">← Staff dashboard</Link>
      <h1 className="text-4xl">August 2027 intake</h1>
      <p>Applications are {current?.open ? 'open' : 'closed'}. Select only formally approved combinations.</p>
      {params.saved && <p role="status">Settings saved.</p>}
      {params.error && (
        <p role="alert">
          Settings unchanged. Opening requires a verified email, requirements, notice, at least one offering
          and approval.
        </p>
      )}
      <form action={save} className="portal">
        <label>
          Admissions email
          <input name="email" type="email" defaultValue={current?.email} />
        </label>
        <label>
          Entry requirements, deadlines and fees
          <textarea rows={5} maxLength={5000} name="requirements" defaultValue={current?.requirements} />
        </label>
        <label>
          Approved privacy notice including retention and contact details
          <textarea rows={6} maxLength={10000} name="privacy" defaultValue={current?.privacy} />
        </label>
        <fieldset className="grid gap-2 md:grid-cols-2">
          <legend>Available programmes</legend>
          {choices.map((c) => (
            <label key={c}>
              <input
                type="checkbox"
                name="offerings"
                value={c}
                defaultChecked={current?.offerings.includes(c)}
              />{' '}
              {c.replace('|', ' · ')}
            </label>
          ))}
        </fieldset>
        <label>
          <input type="checkbox" name="approved" /> I confirm institutional authorization and completed launch
          checks.
        </label>
        <label>
          <input type="checkbox" name="open" defaultChecked={current?.open} /> Accept new applications
        </label>
        <button>Save intake settings</button>
      </form>
    </section>
  )
}
