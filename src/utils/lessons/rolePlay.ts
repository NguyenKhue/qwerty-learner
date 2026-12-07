/** Lowercase, straight apostrophes, single spaces: the form phrases and learner lines are compared in. */
const normal = (text: string) => text.toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim()

/** The fixed words of a phrase-box phrase: what comes before its first ellipsis ("I’m afraid I can’t…" → "i'm afraid i can't"). */
export function phraseStem(phrase: string): string {
  return normal(phrase.split(/…|\.\.\./)[0])
}

/** Every way to say a stem whose words may hold alternatives: "i'll handle it/them" → "i'll handle it", "i'll handle them". */
function variants(stem: string): string[] {
  return stem
    .split(' ')
    .reduce<string[]>(
      (heads, word) => heads.flatMap((head) => word.split('/').map((option) => (head === '' ? option : `${head} ${option}`))),
      [''],
    )
}

/** The phrases (as written in the box) that one of the learner's lines uses, by their fixed words. */
export function usedPhrases(phrases: string[], learnerLines: string[]): Set<string> {
  const lines = learnerLines.map(normal)
  return new Set(
    phrases.filter((phrase) => {
      const stem = phraseStem(phrase)
      return stem !== '' && variants(stem).some((variant) => lines.some((line) => line.includes(variant)))
    }),
  )
}

/** A speaker name of one or two words at the start of a line: "Boss: …", "Student A: …". */
const NAMED = /^(\p{Lu}[\p{L}'’-]*(?: [\p{L}'’-]+)?):\s*(.+)$/u

/** The model conversation of the feedback as lines, each with its speaker's name ('' when the line has none). */
export function modelLines(better: string): { name: string; text: string }[] {
  return better
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '')
    .map((line) => {
      const named = NAMED.exec(line)
      return named ? { name: named[1], text: named[2].trim() } : { name: '', text: line }
    })
}
