/** Lower case, trimmed, single spaces, straight apostrophes: the form two answers are compared in. */
export function normalizeAnswer(text: string): string {
  return text.trim().replace(/\s+/g, ' ').replace(/[’‘]/g, "'").toLowerCase()
}

/** Whether the typed answer is the word: only case, outer spaces, repeated spaces and apostrophe style may differ. */
export function checkAnswer(typed: string, word: string): boolean {
  const answer = normalizeAnswer(typed)
  return answer !== '' && answer === normalizeAnswer(word)
}

/**
 * One character of the word in the verdict. `wrong` carries the letter typed in its place; `extra` the letters typed
 * right after it that the word does not have. A space or punctuation mark typed right is `given`.
 */
export type DiffCell = { char: string; state: 'ok' | 'wrong' | 'missing' | 'given'; typed?: string; extra?: string }

const isLetter = (char: string) => /[\p{L}\p{N}]/u.test(char)

/** Aligns the typed answer with the word (fewest edits) and says, character by character, what went wrong. */
export function diffLetters(typed: string, word: string): { cells: DiffCell[]; leadingExtra: string } {
  const display = word.trim().replace(/\s+/g, ' ')
  const target = normalizeAnswer(display)
  const input = normalizeAnswer(typed)
  const n = input.length
  const m = target.length

  // cost[i][j]: edits to turn input[0..i) into target[0..j)
  const cost: number[][] = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)))
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const diagonal = cost[i - 1][j - 1] + (input[i - 1] === target[j - 1] ? 0 : 1)
      cost[i][j] = Math.min(diagonal, cost[i - 1][j] + 1, cost[i][j - 1] + 1)
    }
  }

  const cells: DiffCell[] = new Array(m)
  const extras: string[] = new Array(m + 1).fill('')
  let i = n
  let j = m
  // Walk back from the end; a match or substitution wins a tie, then a missing letter, then an extra one
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && cost[i][j] === cost[i - 1][j - 1] + (input[i - 1] === target[j - 1] ? 0 : 1)) {
      const char = display[j - 1]
      if (input[i - 1] === target[j - 1]) cells[j - 1] = { char, state: isLetter(char) ? 'ok' : 'given' }
      else cells[j - 1] = { char, state: 'wrong', typed: input[i - 1] }
      i--
      j--
    } else if (j > 0 && cost[i][j] === cost[i][j - 1] + 1) {
      cells[j - 1] = { char: display[j - 1], state: 'missing' }
      j--
    } else {
      extras[j] = input[i - 1] + extras[j]
      i--
    }
  }

  cells.forEach((cell, index) => {
    if (extras[index + 1]) cell.extra = extras[index + 1]
  })
  return { cells, leadingExtra: extras[0] }
}

/** One slot of the hint: the first letter and any space or punctuation are shown, the other letters are empty. */
export type HintCell = { char: string | null; kind: 'given' | 'empty' | 'gap' }

export function hintCells(word: string): HintCell[] {
  return Array.from(word.trim().replace(/\s+/g, ' ')).map((char, index): HintCell => {
    if (char === ' ') return { char: null, kind: 'gap' }
    if (index === 0 || !isLetter(char)) return { char, kind: 'given' }
    return { char: null, kind: 'empty' }
  })
}

/** What to send to the schedule for an answer: the `correct` flag of `cards.reviewQuiz`, or null to send nothing. */
export function gradeFor(correct: boolean, hinted: boolean): boolean | null {
  if (!correct) return false
  return hinted ? null : true
}
