'use client'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { MessageCircle, X } from 'lucide-react'
import { useState } from 'react'

import { answer } from '@/lib/guide/predict'
import topics from '@/lib/guide/guidance.json'
export function CollegeGuide() {
  const path = usePathname()
  const [open, setOpen] = useState(false),
    [history, setHistory] = useState<{ q: string; reply: ReturnType<typeof answer> }[]>([])
  if (path.startsWith('/admin')) return null
  const ask = (q: string) => {
    if (q.trim()) {
      const reply = answer(q)
      setHistory((h) => [{ q: reply.label === 'blocked' ? '' : q, reply }, ...h].slice(0, 6))
    }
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
            {topics.slice(0, 3).map(({ title: q }) => (
              <button className="text-xs rounded-full border px-3 py-2" key={q} onClick={() => ask(q)}>
                {q}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            {history.map(({ q, reply }, i) => {
              const {
                entry: { answer: a, source: url },
                label,
              } = reply
              return (
                <article key={i} className="bg-secondary rounded-xl p-3 mb-2 text-sm break-words">
                  <strong>{label === 'blocked' ? 'Private request' : q}</strong>
                  <p className="my-2">{a}</p>
                  <Link className="underline" onClick={() => setOpen(false)} href={url}>
                    {
                      {
                        '/apply': 'Applicant portal',
                        '/privacy': 'Privacy notice',
                        '/academics': 'Academic programmes',
                        '/contact': 'Contact the college',
                        '/about': 'About Mazowe',
                      }[url]
                    }{' '}
                    →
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
