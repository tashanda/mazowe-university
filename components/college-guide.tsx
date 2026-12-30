'use client'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { MessageCircle, X } from 'lucide-react'
import { useState } from 'react'

// Small local multinomial Naive Bayes classifier. Only reviewed answers can be shown.
const topics = [
  [
    'How do I apply?',
    'apply application start enrol register admission admissions requirements eligibility qualify qualifications open closing deadline intake date august fees cost tuition pay scholarships',
    'Check the applicant portal for intake availability and confirmed requirements. When applications open, sign in with your email, complete the form and review it before submitting.',
    '/apply',
  ],
  [
    'Check my status',
    'status check track decision reference accepted rejected pending response result results update offer',
    'Sign in with the email you used to apply. Your reference, messages and decision appear in the portal. I cannot access your records.',
    '/apply',
  ],
  [
    'Which programmes are planned?',
    'programmes programs programme program study subjects course courses agriculture agricultural science degree faculties taught available',
    'Our plans include crop and soil science, livestock, agricultural engineering and agribusiness. The academics page describes proposed areas. Check the portal for approved offerings.',
    '/academics',
  ],
  [
    'How do I save a draft?',
    'draft save resume continue edit upload documents information school history',
    'Choose Save draft before leaving the form. Return with the same email to continue. Enter academic results as text. Do not send documents here.',
    '/apply',
  ],
  [
    'Where is the college?',
    'where location address campus located mazowe zimbabwe district',
    'Mazowe College is a proposed institution in Mazowe District, Zimbabwe. Confirm visit arrangements before travelling.',
    '/about',
  ],
  [
    'Sign-in help',
    'login sign code password email OTP access account verify verification',
    'Use the email code on the applicant portal. Check your spam folder or request a new code. Never share a code in chat.',
    '/apply',
  ],
  [
    'Contact staff',
    'contact phone call speak human help support assistance staff',
    'Use the contact page for available ways to reach the college. Keep personal records out of chat.',
    '/contact',
  ],
  [
    'Privacy',
    'privacy retention delete data security stored consent',
    'Consult the college privacy notice before sharing personal information.',
    '/privacy',
  ],
]
const tokens = (s: string) => s.toLowerCase().match(/[a-z]+/g) || []
const training = topics.map((t) => tokens(t[1]))
const vocabulary = new Set(training.flat())
function answer(q: string) {
  const words = tokens(q).filter((w) => vocabulary.has(w))
  if (!words.length)
    return ['', '', 'I don’t have a verified answer. Please check with the college.', '/contact']
  const scores = training.map((row) =>
    words.reduce(
      (s, w) => s + Math.log((1 + row.filter((v) => v === w).length) / (row.length + vocabulary.size)),
      0,
    ),
  )
  return topics[scores.indexOf(Math.max(...scores))]
}
export function CollegeGuide() {
  const path = usePathname()
  const [open, setOpen] = useState(false),
    [history, setHistory] = useState<string[]>([])
  if (path.startsWith('/admin')) return null
  const ask = (q: string) => {
    if (q.trim()) setHistory((h) => [q, ...h].slice(0, 6))
  }
  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open && (
        <aside
          aria-label="Mazowe guide"
          className="bg-card border rounded-2xl shadow-2xl mb-2 p-5 space-y-4 w-[min(23rem,90vw)] max-h-[70dvh] overflow-auto"
        >
          <h2 className="text-2xl">Mazowe guide</h2>
          <p className="text-sm">
            I match questions to college guidance on this device. Please leave out personal details.
          </p>
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault()
              ask(String(new FormData(e.currentTarget).get('q')))
              e.currentTarget.reset()
            }}
          >
            <input
              className="min-w-0 flex-1 border rounded-lg p-2"
              aria-label="Your question"
              name="q"
              required
              maxLength={180}
              placeholder="Ask about admissions"
            />
            <button className="text-primary font-semibold">Ask</button>
          </form>
          <div className="flex flex-wrap gap-1">
            {topics.slice(0, 3).map(([q]) => (
              <button className="text-xs rounded-full border px-3 py-2" key={q} onClick={() => ask(q)}>
                {q}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            {history.map((q, i) => {
              const [, , a, url] = answer(q)
              return (
                <article key={i} className="bg-secondary rounded-xl p-3 mb-2 text-sm break-words">
                  <strong>{q}</strong>
                  <p className="my-2">{a}</p>
                  <Link className="underline" onClick={() => setOpen(false)} href={url}>
                    Go to {url.slice(1)} →
                  </Link>
                </article>
              )
            })}
          </div>
        </aside>
      )}
      <button
        aria-expanded={open}
        onClick={() => {
          setOpen(!open)
          setHistory([])
        }}
        className="ml-auto flex items-center gap-2 bg-primary text-primary-foreground rounded-full px-5 py-3 shadow-lg"
      >
        {open ? <X size={18} /> : <MessageCircle size={18} />}
        {open ? 'Close' : 'Ask Mazowe'}
      </button>
    </div>
  )
}
