import Link from 'next/link'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/prisma'
import { homepage, viewer } from '@/lib/portal'
import { requireAdmin } from '@/lib/supabase/authorization'
import { z } from 'zod'
async function publish(form: FormData) {
  'use server'
  const staff = await viewer()
  if (!staff?.admin) redirect('/admin/login')
  const data = {
    title: z.string().trim().min(1).max(120).parse(form.get('title')),
    introduction: z.string().trim().min(1).max(600).parse(form.get('introduction')),
    updatedBy: staff.id,
  }
  await prisma.homepage.upsert({ where: { id: 'home' }, create: { id: 'home', ...data }, update: data })
  revalidatePath('/')
  redirect('/admin/homepage?saved=1')
}
export default async function Editor({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requireAdmin()
  const content = await homepage()
  return (
    <section className="mx-auto max-w-3xl px-5 py-12 space-y-6">
      <Link href="/admin">← Staff dashboard</Link>
      <h1 className="text-4xl">Edit the homepage</h1>
      {(await searchParams).saved && (
        <p role="status">
          Homepage updated.{' '}
          <Link className="underline" href="/">
            View homepage
          </Link>
        </p>
      )}
      <form action={publish} className="portal">
        <label>
          Headline
          <input required maxLength={120} name="title" defaultValue={content.title} />
        </label>
        <label>
          Introduction
          <textarea
            required
            rows={6}
            maxLength={600}
            name="introduction"
            defaultValue={content.introduction}
          />
        </label>
        <button>Publish homepage text</button>
      </form>
    </section>
  )
}
