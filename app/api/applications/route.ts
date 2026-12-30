import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { viewer } from '@/lib/portal'
import { ApplicationSchema } from '@/lib/validation/application'
import { readBody } from '@/lib/body'
const fail = (status: number, error: string) => Response.json({ error }, { status })
async function write(request: Request, draft: boolean) {
  if (!process.env.DATABASE_URL) return fail(503, 'Service unavailable')
  const user = await viewer()
  if (!user) return fail(401, 'Sign in to continue.')
  const owner = user.id
  let body: unknown
  try {
    body = await readBody(request)
  } catch {
    return fail(400, 'Invalid or oversized request.')
  }
  try {
    return await prisma.$transaction(async (db) => {
      const [settings] = await db.$queryRaw<
        Array<{ open: boolean; offerings: string[] }>
      >`SELECT "open","offerings" FROM "Intake" WHERE id='AUGUST_2027' FOR SHARE`
      if (!settings?.open) return fail(409, 'Applications are closed.')
      if (draft) {
        const parsed = z.record(z.string().max(40), z.string().max(5000)).safeParse(body)
        if (
          !parsed.success ||
          Object.keys(parsed.data).some((k) => !Object.hasOwn(ApplicationSchema.shape, k))
        )
          return fail(422, 'Check draft fields.')
        if (await db.application.findUnique({ where: { owner } }))
          return fail(409, 'An application already exists.')
        await db.draft.upsert({
          where: { owner },
          create: { owner, answers: parsed.data },
          update: { answers: parsed.data },
        })
        return Response.json({ ok: true })
      }
      const result = ApplicationSchema.safeParse(body)
      if (!result.success || result.data.email !== user.email)
        return fail(422, 'Check your details and verified email.')
      const a = result.data
      if (!settings.offerings.includes(a.program + '|' + a.studyLevel))
        return fail(422, 'Select an available programme and level.')
      const existing = await db.application.findUnique({ where: { owner } })
      if (existing) {
        const same = Object.entries(a).every(([k, v]) =>
          k === 'dateOfBirth'
            ? existing.dateOfBirth.toISOString().slice(0, 10) === v
            : existing[k as keyof typeof existing] === (v ?? null),
        )
        return same
          ? Response.json({ ok: true, id: existing.id })
          : fail(409, 'An application already exists. Reload the portal.')
      }
      const application = await db.application.create({
        data: {
          ...a,
          owner,
          dateOfBirth: new Date(a.dateOfBirth),
          events: {
            create: {
              actor: owner,
              status: 'SUBMITTED',
              message: 'Application received. Check here for updates.',
            },
          },
        },
        select: { id: true },
      })
      await db.draft.deleteMany({ where: { owner } })
      return Response.json({ ok: true, id: application.id }, { status: 201 })
    })
  } catch (e) {
    if (e instanceof Error && 'code' in e && e.code === 'P2002')
      return fail(409, 'Already submitted. Reload the portal to see your receipt.')
    return fail(503, 'Unable to save. Please retry.')
  }
}
export function POST(request: Request) {
  return write(request, false)
}
export function PUT(request: Request) {
  return write(request, true)
}
