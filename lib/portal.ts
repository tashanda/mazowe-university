import { prisma } from './prisma'
import { createClient } from './supabase/server'
import { applicationPrograms, studyLevels } from './admissions'
export const choices = applicationPrograms.flatMap((program) =>
  studyLevels.map((level) => program + '|' + level),
)
export const connected = Boolean(
  process.env.DATABASE_URL &&
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
)
export async function intake() {
  if (!process.env.DATABASE_URL) return null
  return prisma.intake.findUnique({ where: { id: 'AUGUST_2027' } })
}
export async function viewer() {
  if (!connected) return null
  const {
    data: { user },
    error,
  } = await (await createClient()).auth.getUser()
  return !error && user?.email_confirmed_at && user.email
    ? { id: user.id, email: user.email, admin: user.app_metadata.role === 'admin' }
    : null
}
export async function homepage() {
  const defaults = {
    title: 'Cultivating knowledge for Zimbabwe’s agricultural future',
    introduction:
      'Mazowe College is a proposed college in Mazowe District. Our plans connect agricultural education, applied research and community extension through responsible use of technology.',
  }
  if (!process.env.DATABASE_URL) return defaults
  return (await prisma.homepage.findUnique({ where: { id: 'home' } })) ?? defaults
}
