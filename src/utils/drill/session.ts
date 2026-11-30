export type DrillLength = 10 | 20 | 'all'
/** `answer` is null when the learner revealed the item instead of answering. */
export type DrillResult<I, A> = { item: I; answer: A | null; correct: boolean }
export type DrillSession<I, A> = { items: I[]; index: number; checked: DrillResult<I, A> | null; results: DrillResult<I, A>[] }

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

/** Shuffles `items` and takes `length` of them (all for 'all'), capped at the number of items and never repeating one. */
export function buildRound<I>(items: I[], length: DrillLength, random: () => number = Math.random): I[] {
  const shuffled = shuffle(items, random)
  return length === 'all' ? shuffled : shuffled.slice(0, Math.min(length, items.length))
}

export function createDrill<I, A>(items: I[]): DrillSession<I, A> {
  return { items, index: 0, checked: null, results: [] }
}

export function currentItem<I, A>(s: DrillSession<I, A>): I | undefined {
  return s.items[s.index]
}

export function isDrillDone<I, A>(s: DrillSession<I, A>): boolean {
  return s.index >= s.items.length
}

function record<I, A>(s: DrillSession<I, A>, result: DrillResult<I, A>): DrillSession<I, A> {
  return { ...s, checked: result, results: s.results.concat(result) }
}

/** Checks the answer once. Ignored when finished or already checked; callers reject blank answers themselves. */
export function checkAnswer<I, A>(s: DrillSession<I, A>, answer: A, isRight: (item: I, answer: A) => boolean): DrillSession<I, A> {
  const item = currentItem(s)
  if (item === undefined || s.checked !== null) return s
  return record(s, { item, answer, correct: isRight(item, answer) })
}

/** Gives up on the current item and records it as wrong. Ignored when finished or already checked. */
export function revealAnswer<I, A>(s: DrillSession<I, A>): DrillSession<I, A> {
  const item = currentItem(s)
  if (item === undefined || s.checked !== null) return s
  return record(s, { item, answer: null, correct: false })
}

/** Moves to the next item. Ignored until the current item has been checked. */
export function nextItem<I, A>(s: DrillSession<I, A>): DrillSession<I, A> {
  if (isDrillDone(s) || s.checked === null) return s
  return { ...s, index: s.index + 1, checked: null }
}

/** Score and the distinct items answered wrong, in the order they were missed. */
export function drillSummary<I, A>(s: DrillSession<I, A>, keyOf: (item: I) => string): { total: number; correct: number; missed: I[] } {
  let correct = 0
  const seen = new Set<string>()
  const missed: I[] = []
  for (const result of s.results) {
    if (result.correct) {
      correct += 1
      continue
    }
    const key = keyOf(result.item)
    if (seen.has(key)) continue
    seen.add(key)
    missed.push(result.item)
  }
  return { total: s.results.length, correct, missed }
}
