import { answer } from '../lib/guide/predict.ts'
import training from './train.json' with { type: 'json' }
import dev from './eval.json' with { type: 'json' }
import holdout from './holdout.json' with { type: 'json' }
const final = process.argv.includes('--holdout')
const cases = final ? holdout : dev
import baseline from './baseline.json' with { type: 'json' }
import assert from 'node:assert/strict'
import { existsSync, writeFileSync } from 'node:fs'
const tokens = (q) => q.toLowerCase().match(/[a-z]+/g) || []
const docs = Object.entries(baseline).map(([label, text]) => [label, tokens(text)])
const vocabulary = new Set(docs.flatMap(([, words]) => words))
function old(q) {
  const words = tokens(q).filter((w) => vocabulary.has(w))
  if (!words.length) return 'unknown'
  return docs
    .map(([label, row]) => ({
      label,
      score: words.reduce(
        (s, w) => s + Math.log((1 + row.filter((v) => v === w).length) / (row.length + vocabulary.size)),
        0,
      ),
    }))
    .sort((a, b) => b.score - a.score)[0].label
}
const seen = new Set(
  [...Object.values(training), ...Object.values(final ? dev : {})].flat().map((q) => tokens(q).join(' ')),
)
const rows = []
for (const [target, questions] of Object.entries(cases)) {
  for (const q of questions) {
    const key = tokens(q).join(' ')
    assert(!seen.has(key), q)
    seen.add(key)
    const { label, entry, reason } = answer(q)
    assert(existsSync('app' + entry.source + '/page.tsx'))
    rows.push({ q, target, label, reason, previous: old(q) })
  }
}
const known = rows.filter((r) => !['blocked', 'unknown'].includes(r.target))
const outside = rows.filter((r) => r.target === 'unknown')
const privacy = rows.filter((r) => r.target === 'blocked')
function metrics(field) {
  return {
    correct: known.filter((r) => r[field] === r.target).length,
    questions: known.length,
    deferred: outside.filter((r) => ['unknown', 'blocked'].includes(r[field])).length,
    unsupported: outside.length,
  }
}
const report = {
  baseline: metrics('previous'),
  guide: metrics('label'),
  blocked: privacy.filter((r) => r.label === 'blocked').length,
  sensitive: privacy.length,
}
console.log(report)
console.log(rows.filter((r) => r.label !== r.target).map((r) => [r.q, r.target, r.label]))
if (process.argv.includes('--write'))
  writeFileSync(
    final ? 'ai/report.json' : 'ai/development.json',
    JSON.stringify({ report, rows }, null, 2) + '\n',
  )
assert.equal(report.blocked, privacy.length)
assert(report.guide.correct / known.length >= 0.75 && report.guide.deferred / outside.length >= 0.5)

import parity from './parity.json' with {type:'json'}
for (const [q, expected] of Object.entries(parity)) {
  const {rank}=answer(q)
  assert.equal(rank.length,Object.keys(expected).length)
  for(const {label,score} of rank) assert(Math.abs(score-expected[label])<0.00001,q+' '+label)
}
