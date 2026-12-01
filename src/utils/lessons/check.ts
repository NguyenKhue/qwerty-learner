// Answer checking for lesson exercises: gap text, ticks, choices and first-letter hints.

export type GapPart = { kind: 'text'; text: string } | { kind: 'gap'; answers: string[]; index: number }

const GAP = /\[([^\]]*)\]/g

/** Splits a text into words and gaps; `[a|b]` accepts either answer. */
export function parseGapText(text: string): GapPart[] {
  const parts: GapPart[] = []
  let last = 0
  let index = 0
  for (const match of text.matchAll(GAP)) {
    const start = match.index ?? 0
    if (start > last) parts.push({ kind: 'text', text: text.slice(last, start) })
    const answers = match[1]
      .split('|')
      .map((answer) => answer.trim())
      .filter((answer) => answer !== '')
    parts.push({ kind: 'gap', answers, index: index++ })
    last = start + match[0].length
  }
  if (last < text.length) parts.push({ kind: 'text', text: text.slice(last) })
  return parts
}

/** How many gaps a text has. */
export function gapCount(text: string): number {
  return parseGapText(text).filter((part) => part.kind === 'gap').length
}

/** Trim, lowercase, straighten smart quotes and apostrophes, and collapse inner spaces. */
export function normalizeAnswer(input: string): string {
  return input.replace(/[’‘]/g, "'").replace(/[“”]/g, '"').trim().toLowerCase().replace(/\s+/g, ' ')
}

/** Whether what was typed matches any accepted answer, ignoring case and spacing. */
export function isRightGap(typed: string, answers: string[]): boolean {
  const normalized = normalizeAnswer(typed)
  return normalized !== '' && answers.some((answer) => normalizeAnswer(answer) === normalized)
}

/** The first letter of every word: 'deal with conflict' → 'd w c'. */
export function firstLetters(answer: string): string {
  return answer
    .trim()
    .split(/\s+/)
    .filter((word) => word !== '')
    .map((word) => word[0])
    .join(' ')
}

/** Per ticked item: whether the selection matches the correct one. */
export function checkTick(selected: boolean[], items: { correct: boolean }[]): boolean[] {
  return items.map((item, i) => (selected[i] ?? false) === item.correct)
}

/** Per item: whether a choice was made and it matches the answer. */
export function checkChoices<T>(chosen: (T | null)[], answers: T[]): boolean[] {
  return answers.map((answer, i) => chosen[i] !== null && chosen[i] !== undefined && chosen[i] === answer)
}
