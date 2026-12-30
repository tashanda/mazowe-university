import { intake } from '@/lib/portal'
import { readBody } from '@/lib/body'
import { NextResponse } from 'next/server'
import { InquirySchema } from '@/lib/validation/inquiry'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  if (!(await intake())?.privacy) {
    return NextResponse.json({ error: 'Service unavailable' }, { status: 503 })
  }

  let body: unknown
  try {
    body = await readBody(request, 16000)
  } catch (e) {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const parsed = InquirySchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Validation failed', details: parsed.error.flatten() }, { status: 422 })
  }

  try {
    const recent = await prisma.inquiry.count({
      where: {
        email: { equals: parsed.data.email, mode: 'insensitive' },
        createdAt: { gte: new Date(Date.now() - 3600000) },
      },
    })
    if (recent >= 5) return NextResponse.json({ error: 'Please try again later' }, { status: 429 })
    const created = await prisma.inquiry.create({ data: parsed.data })
    return NextResponse.json({ ok: true, id: created.id })
  } catch (e) {
    console.error('Inquiry save failed')
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
