import { z } from 'zod'

export const interests = [
  'Undergraduate study (future)',
  'Postgraduate / research (future)',
  'Partnership or collaboration',
  'Community / extension programs',
  'General updates',
] as const

export const InquirySchema = z.object({
  firstName: z.string().trim().max(100).min(1, 'First name is required'),
  lastName: z.string().trim().max(100).min(1, 'Last name is required'),
  email: z.string().trim().max(320).email('Invalid email address'),
  phone: z.string().max(50).optional().nullable(),
  interest: z.enum(interests),
  message: z.string().max(2000).optional().nullable(),
})

export type InquiryInput = z.infer<typeof InquirySchema>
