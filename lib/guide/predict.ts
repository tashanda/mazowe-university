import model from './model.json' with { type: 'json' }
import guidance from './guidance.json' with { type: 'json' }

const index = new Map(model.terms.map((term, i) => [term, i]))
const terms = (s: string) => (s.toLowerCase().match(/[a-z]+/g) || []).filter((w) => !model.stop.includes(w))
const sensitive =
  /@|(?:\d[\s()+.-]*){5}|ignore .*instructions|system prompt|(?:show|list|dump|export|give me).*(?:applicant|student).*(?:emails?|records?|names?|details)|database password|(?:approve|accept|reject) my application|private key/i
export function predict(question: string) {
  const q = question.trim()
  if (q.length > 180 || sensitive.test(q)) return { label: 'blocked', reason: 'privacy', rank: [] }
  // Reproduce sklearn char_wb, including one short feature for short words.
  if (
    /\b(fees?|finance|loan|financial|scholarships?|visa|tuition|jobs?|housing|accommodation|wifi|medicine|weather|price|salary|payment|cost|grant|buy|delivery|sell|hire|bus|transport|library|bank|programming)\b/i.test(
      q,
    )
  )
    return { label: 'unknown', reason: 'outside scope', rank: [] }
  const counts = new Map<number, number>()
  let grams = 0,
    matched = 0
  for (const token of terms(q)) {
    const word = ' ' + token + ' '
    for (let n = 3; n <= 5; n++) {
      for (let p = 0; p <= Math.max(0, word.length - n); p++) {
        grams++
        const id = index.get(word.slice(p, p + n))
        if (id !== undefined) {
          matched++
          counts.set(id, (counts.get(id) || 0) + 1)
        }
      }
      if (n >= word.length) break
    }
  }
  const vector = Array.from(counts, ([i, c]) => [i, c * model.idf[i]])
  const norm = Math.hypot(...vector.map(([, v]) => v)) || 1
  const rank = model.classes
    .map((label, j) => ({
      label,
      score: model.bias[j] + vector.reduce((sum, [i, v]) => sum + model.weights[j][i] * v, 0) / norm,
    }))
    .sort((a, b) => b.score - a.score)
  const best = rank[0]
  const reason =
    best.label === 'unknown'
      ? 'outside scope'
      : matched / grams < 0.18 || best.score < -0.25
        ? 'weak evidence'
        : best.score - rank[1].score < 0.18
          ? 'ambiguous'
          : 'match'
  return { label: reason === 'match' ? best.label : 'unknown', reason, rank }
}
export function answer(q: string) {
  const result = predict(q)
  const entry = guidance.find((item) => item.id === result.label)
  return {
    ...result,
    entry: entry ?? {
      title: 'Contact admissions',
      source: '/contact',
      answer:
        result.label === 'blocked'
          ? 'Please keep personal details and codes out of chat. I cannot view records or make admissions decisions.'
          : 'I can’t verify that from the guide. Please check with the college.',
    },
  }
}
