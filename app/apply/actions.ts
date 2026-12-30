'use server'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { viewer } from '@/lib/portal'
import { prisma } from '@/lib/prisma'
export async function signOut() {
  await (await createClient()).auth.signOut({ scope: 'local' })
  redirect('/apply')
}
export async function reply(data: FormData) {
  const user = await viewer()
  if (!user) redirect('/apply')
  const message = String(data.get('message') || '').trim()
  const confirm = data.get('confirm') === 'yes'
  if (!confirm && (!message || message.length > 3000)) redirect('/apply?error=1')
  const result = await prisma.$transaction(async (db) => {
    const changed = await db.application.updateMany({
      where: {
        id: String(data.get('id')),
        owner: user.id,
        status: confirm ? 'ACCEPTED' : 'MORE_INFORMATION_REQUIRED',
        offerConfirmed: false,
      },
      data: confirm ? { offerConfirmed: true } : { status: 'UNDER_REVIEW' },
    })
    if (!changed.count) return false
    await db.applicationEvent.create({
      data: {
        applicationId: String(data.get('id')),
        actor: user.id,
        status: confirm ? 'ACCEPTED' : 'UNDER_REVIEW',
        message: confirm ? 'Applicant confirmed the offer.' : message,
      },
    })
    return true
  })
  redirect(result ? '/apply' : '/apply?error=1')
}
