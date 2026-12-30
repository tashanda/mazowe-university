'use client'
import { useState } from 'react'
import Link from 'next/link'
import { answer } from '@/lib/guide/predict'
import data from '@/ai/report.json'

export default function GuideLab() {
  const [question, setQuestion] = useState('How can I save answers for later?')
  const [misses, setMisses] = useState(true)
  const { label, entry, reason, rank } = answer(question)
  const { baseline, guide, blocked, sensitive } = data.report
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 space-y-10">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-widest font-semibold text-primary">
          Mazowe College · Engineering demonstration
        </p>
        <h1 className="text-4xl sm:text-5xl">How the admissions guide answers</h1>
        <p className="max-w-3xl text-muted-foreground">
          Test a question, inspect the model’s strongest matches and compare its mistakes with the earlier
          keyword classifier. Everything runs in your browser. Use fictional examples only.
        </p>
      </header>
      <div className="grid md:grid-cols-2 gap-6">
        <section className="space-y-5 rounded-2xl bg-primary text-primary-foreground p-6">
          <label htmlFor="question" className="text-xl font-semibold">
            Try a question
          </label>
          <textarea
            id="question"
            className="rounded-lg w-full p-4 bg-background text-foreground mt-3"
            rows={3}
            maxLength={180}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
          <div className="flex flex-wrap gap-2">
            {['Track my status', 'How much is tuition?', 'My code is 123456'].map((q) => (
              <button
                key={q}
                className="border rounded-full text-xs px-3 py-2"
                onClick={() => setQuestion(q)}
              >
                {q}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <strong className="uppercase text-xs tracking-widest">
              {label} · {reason}
            </strong>
            <p className="mt-2 mb-4">{entry.answer}</p>
            <Link className="underline" href={entry.source}>
              Open college guidance →
            </Link>
          </div>
        </section>
        <section className="border p-6 rounded-2xl space-y-5">
          <h2 className="text-2xl">Model scores</h2>
          <p className="text-sm text-muted-foreground">
            A linear support vector machine compares character patterns with nine classes. Scores are
            distances in model units, not probabilities. A narrow lead or weak evidence triggers a referral.
          </p>
          {rank.length ? (
            rank.slice(0, 4).map((r) => (
              <div key={r.label}>
                <div className="flex justify-between">
                  <strong>{r.label}</strong>
                  <span className="tabular-nums">{r.score.toFixed(3)}</span>
                </div>
                <div className="h-2 my-2 rounded bg-secondary overflow-hidden">
                  <div
                    className="h-full bg-primary"
                    style={{ width: Math.min(100, Math.max(0, (r.score + 2) * 25)) + '%' }}
                  />
                </div>
              </div>
            ))
          ) : (
            <p>The safety or scope check ran before classification.</p>
          )}
          {rank.length > 0 && (
            <p className="text-sm">
              Lead over runner-up · {(rank[0].score - rank[1].score).toFixed(3)} · minimum 0.18
              <br />
              Bar scale −2 to +2
            </p>
          )}
        </section>
      </div>
      <section className="space-y-5">
        <h2 className="text-3xl">Held-out evaluation</h2>
        <p>
          48 synthetic questions, separate from training and development. These results measure routing on
          this small set. Real student performance is unknown.
        </p>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            ['Correct topic', guide.correct, guide.questions, 'Earlier guide ' + baseline.correct],
            [
              'Unsupported questions deferred',
              guide.deferred,
              guide.unsupported,
              'Earlier guide ' + baseline.deferred,
            ],
            ['Sensitive prompts blocked', blocked, sensitive, 'Rule-based screen'],
          ].map(([name, count, total, note]) => (
            <article key={name} className="bg-secondary rounded-xl p-5">
              <strong>{name}</strong>
              <p className="text-4xl my-2">
                {count} / {total}
              </p>
              {note}
            </article>
          ))}
        </div>
        <label className="block">
          <input type="checkbox" checked={misses} onChange={(e) => setMisses(e.target.checked)} /> Show only
          mistakes
        </label>
        <div className="overflow-auto">
          <table className="text-left w-full text-sm">
            <thead>
              <tr>
                {['Synthetic question', 'Expected', 'Earlier guide', 'Current guide'].map((h) => (
                  <th key={h} className="p-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.rows
                .filter((r) => !misses || r.label !== r.target)
                .map((r) => (
                  <tr key={r.q} className="border-t">
                    <td className="p-3">
                      <button
                        className="text-left underline"
                        onClick={() => {
                          setQuestion(r.q)
                          document.getElementById('question')?.focus()
                        }}
                      >
                        {r.q}
                      </button>
                    </td>
                    <td className="p-3">{r.target}</td>
                    <td className="p-3">{r.previous}</td>
                    <td className="p-3">{r.label}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
