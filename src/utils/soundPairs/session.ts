import type { SoundPair } from '@/resources/soundPairs'
import { SOUND_CONTRASTS } from '@/resources/soundPairs'

export type PairQuestion = { pair: SoundPair; answer: 'a' | 'b' }
export type PairResult = { question: PairQuestion; correct: boolean }
export type PairSession = { questions: PairQuestion[]; index: number; picked: 'a' | 'b' | null; results: PairResult[] }

/** Identifies a pair by its words, so the same pair is caught even when it is a different object. */
function pairKey(pair: SoundPair): string {
  return `${pair.contrast}|${pair.a.word}|${pair.b.word}`
}

function shuffle<T>(items: T[], random: () => number): T[] {
  const out = items.slice()
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.min(i, Math.floor(random() * (i + 1)))
    const item = out[i]
    out[i] = out[j]
    out[j] = item
  }
  return out
}

/**
 * Builds a round of `length` questions from `pairs`. A short set is reshuffled when it runs out so the round is
 * never short, and the same pair is not asked twice in a row when there are at least two pairs.
 */
export function buildRound(pairs: SoundPair[], length: number, random: () => number = Math.random): PairQuestion[] {
  const count = Math.max(0, Math.floor(length))
  if (pairs.length === 0) return []
  const questions: PairQuestion[] = []
  let pool: SoundPair[] = []
  while (questions.length < count) {
    if (pool.length === 0) {
      pool = shuffle(pairs, random)
      const previous = questions[questions.length - 1]
      if (previous && pool.length > 1 && pairKey(pool[0]) === pairKey(previous.pair)) {
        const swapAt = 1 + Math.min(pool.length - 2, Math.floor(random() * (pool.length - 1)))
        const first = pool[0]
        pool[0] = pool[swapAt]
        pool[swapAt] = first
      }
    }
    const pair = pool.shift()
    if (!pair) break
    questions.push({ pair, answer: random() < 0.5 ? 'a' : 'b' })
  }
  return questions
}

export function createPairSession(questions: PairQuestion[]): PairSession {
  return { questions, index: 0, picked: null, results: [] }
}

export function currentPairQuestion(s: PairSession): PairQuestion | undefined {
  return s.questions[s.index]
}

export function isPairSessionDone(s: PairSession): boolean {
  return s.index >= s.questions.length
}

/** Answers the current question. Ignored when finished or already answered. */
export function pick(s: PairSession, side: 'a' | 'b'): PairSession {
  const question = currentPairQuestion(s)
  if (!question || s.picked !== null) return s
  return {
    ...s,
    picked: side,
    results: s.results.concat({ question, correct: side === question.answer }),
  }
}

/** Moves on without a result. Ignored when finished or already answered. */
export function skip(s: PairSession): PairSession {
  if (isPairSessionDone(s) || s.picked !== null) return s
  return { ...s, index: s.index + 1, picked: null }
}

/** Moves to the next question. Ignored until the current question has been answered. */
export function nextPair(s: PairSession): PairSession {
  if (isPairSessionDone(s) || s.picked === null) return s
  return { ...s, index: s.index + 1, picked: null }
}

/** Score, per-contrast counts (in `SOUND_CONTRASTS` order) and the distinct pairs that were missed. */
export function pairSummary(s: PairSession): {
  total: number
  correct: number
  byContrast: Array<{ contrast: string; correct: number; total: number }>
  missed: SoundPair[]
} {
  const order = SOUND_CONTRASTS.map((contrast) => contrast.id)
  const counts = new Map<string, { correct: number; total: number }>()
  const missedKeys = new Set<string>()
  const missed: SoundPair[] = []
  let correct = 0
  for (const result of s.results) {
    const contrast = result.question.pair.contrast
    let entry = counts.get(contrast)
    if (!entry) {
      entry = { correct: 0, total: 0 }
      counts.set(contrast, entry)
      if (!order.includes(contrast)) order.push(contrast)
    }
    entry.total += 1
    if (result.correct) {
      correct += 1
      entry.correct += 1
    } else {
      const key = pairKey(result.question.pair)
      if (!missedKeys.has(key)) {
        missedKeys.add(key)
        missed.push(result.question.pair)
      }
    }
  }
  const byContrast = order.flatMap((contrast) => {
    const entry = counts.get(contrast)
    return entry ? [{ contrast, correct: entry.correct, total: entry.total }] : []
  })
  return { total: s.results.length, correct, byContrast, missed }
}
