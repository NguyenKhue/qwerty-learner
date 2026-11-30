// Markup of an email phrase: `...` is a blank, `(slot)` a named blank, `{a|b}` alternatives where an option may be
// several words or empty (`{would like to|}` makes the words optional). Everything else is words as written.

export type PhraseToken = { kind: 'word'; text: string } | { kind: 'blank'; text: string } | { kind: 'alt'; options: string[][] }
export type WordMark = { text: string; matched: boolean }

const OPEN: Record<string, string> = { '{': '}', '(': ')' }

/** Splits on spaces outside braces and brackets, so `{your help|the update}` and `(+ comparative)` stay whole. */
function chunks(text: string): string[] {
  const out: string[] = []
  const stack: string[] = []
  let current = ''
  for (const char of text) {
    if (char in OPEN) stack.push(OPEN[char])
    else if (char === '}' || char === ')') {
      if (stack.pop() !== char) throw new Error(`Unbalanced "${char}" in: ${text}`)
    }
    if (/\s/.test(char) && stack.length === 0) {
      if (current) out.push(current)
      current = ''
    } else {
      current += char
    }
  }
  if (stack.length > 0) throw new Error(`Unclosed bracket in: ${text}`)
  if (current) out.push(current)
  return out
}

/** A chunk is a blank when, apart from surrounding punctuation, it is `...` or a bracketed slot. */
function isBlank(chunk: string): boolean {
  const core = chunk.replace(/^[^.(\w]+|[^.)\w]+$/g, '')
  return /^\.{3,}$/.test(core) || /^\(.*\)$/.test(core)
}

export function parsePhrase(text: string): PhraseToken[] {
  return chunks(text).map((chunk): PhraseToken => {
    const brace = chunk.indexOf('{')
    if (brace >= 0) {
      const end = chunk.lastIndexOf('}')
      const outside = chunk.slice(0, brace) + chunk.slice(end + 1)
      if (/\w/.test(outside)) throw new Error(`Letters next to an alternative in: ${text}`)
      const options = chunk
        .slice(brace + 1, end)
        .split('|')
        .map((option) => option.split(/\s+/).filter((word) => word !== ''))
      return { kind: 'alt', options }
    }
    return isBlank(chunk) ? { kind: 'blank', text: chunk } : { kind: 'word', text: chunk }
  })
}

/** The phrase as shown: alternatives joined with slashes, optional words in brackets. */
export function displayText(text: string): string {
  return text.replace(/\{([^}]*)\}/g, (_, inner: string) => {
    const options = inner.split('|').map((option) => option.trim())
    const filled = options.filter((option) => option !== '')
    return filled.length < options.length ? `(${filled.join('/')})` : filled.join('/')
  })
}

/** Lowercase words without punctuation; smart quotes become straight and typed blanks are dropped. */
export function normalizeWords(input: string): string[] {
  return input
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\.{3,}|…/g, ' ')
    .replace(/\([^)]*\)/g, ' ')
    .toLowerCase()
    .split(/\s+/)
    .map((word) => word.replace(/[^a-z0-9']/g, ''))
    .filter((word) => word !== '')
}

/** Every accepted word sequence: one per choice of the alternatives, blanks left out. */
export function expansions(text: string): string[][] {
  let sequences: string[][] = [[]]
  for (const token of parsePhrase(text)) {
    if (token.kind === 'word') {
      const words = normalizeWords(token.text)
      sequences = sequences.map((sequence) => sequence.concat(words))
    } else if (token.kind === 'alt') {
      const options = token.options.map((option) => normalizeWords(option.join(' ')))
      sequences = sequences.flatMap((sequence) => options.map((option) => sequence.concat(option)))
    }
  }
  return sequences
}

const sameWords = (a: string[], b: string[]) => a.length === b.length && a.every((word, i) => word === b[i])

export function isRightPhrase(typed: string, text: string): boolean {
  const words = normalizeWords(typed)
  return words.length > 0 && expansions(text).some((expansion) => sameWords(words, expansion))
}

/** Indexes of a longest common subsequence of `a` and `b`. */
function lcs(a: string[], b: string[]): { inA: Set<number>; inB: Set<number> } {
  const table = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0))
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      table[i][j] = a[i] === b[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1])
    }
  }
  const inA = new Set<number>()
  const inB = new Set<number>()
  let i = 0
  let j = 0
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      inA.add(i++)
      inB.add(j++)
    } else if (table[i + 1][j] >= table[i][j + 1]) i++
    else j++
  }
  return { inA, inB }
}

/** Word-by-word comparison with the accepted sequence closest to what was typed. */
export function diffPhrase(typed: string, text: string): { expected: WordMark[]; typed: WordMark[] } {
  const words = normalizeWords(typed)
  let best: { expansion: string[]; match: ReturnType<typeof lcs> } | null = null
  for (const expansion of expansions(text)) {
    const match = lcs(expansion, words)
    if (best === null || match.inA.size > best.match.inA.size) best = { expansion, match }
  }
  if (best === null) return { expected: [], typed: words.map((word) => ({ text: word, matched: false })) }
  const { expansion, match } = best
  return {
    expected: expansion.map((word, i) => ({ text: word, matched: match.inA.has(i) })),
    typed: words.map((word, i) => ({ text: word, matched: match.inB.has(i) })),
  }
}

function hintWords(written: string): string[] {
  const first = written.match(/[A-Za-z0-9]/)?.[0] ?? ''
  return normalizeWords(written).map((word) => first + '_'.repeat(Math.max(0, word.length - 1)))
}

/** The first letter of every word to type, the rest as underscores; blanks as an ellipsis. */
export function hintText(text: string): string {
  const parts: string[] = []
  for (const token of parsePhrase(text)) {
    if (token.kind === 'word') parts.push(...hintWords(token.text))
    else if (token.kind === 'blank') parts.push('…')
    else for (const word of token.options[0]) parts.push(...hintWords(word))
  }
  return parts.join(' ')
}
