/** Recent answers per contrast, newest last; at most 20 per contrast. */
export type PairHistory = Record<string, boolean[]>

const MAX_RECENT = 20

/** Appends answers to their contrast's recent list, keeping only the newest 20. Returns a new history. */
export function recordAnswers(h: PairHistory, results: Array<{ contrast: string; correct: boolean }>): PairHistory {
  const next: PairHistory = { ...h }
  for (const result of results) {
    const recent = next[result.contrast] ?? []
    next[result.contrast] = recent.concat(result.correct).slice(-MAX_RECENT)
  }
  return next
}

/** Accuracy over the recent answers of a contrast, as a whole percent; `null` when it has no answers. */
export function accuracy(h: PairHistory, contrast: string): number | null {
  const recent = h[contrast]
  if (!recent || recent.length === 0) return null
  const correct = recent.filter(Boolean).length
  return Math.round((correct / recent.length) * 100)
}
