/**
 * How much of a spoken answer is the earlier better answer read back. At or above this share the learner was
 * practising that answer, so the grader keeps it instead of writing a new one.
 */
export const READ_BACK_SHARE = 0.8

/** The words of a text, lower case, without punctuation (apostrophes inside words stay: don't, other's). */
function wordsOf(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .split(/[^a-z0-9']+/)
    .map((word) => word.replace(/^'+|'+$/g, ''))
    .filter((word) => word !== '')
}

/** The length of the longest run of words both texts have in the same order (not necessarily side by side). */
function commonInOrder(a: string[], b: string[]): number {
  let previous = new Array<number>(b.length + 1).fill(0)
  for (const word of a) {
    const row = new Array<number>(b.length + 1).fill(0)
    for (let j = 1; j <= b.length; j++) {
      row[j] = word === b[j - 1] ? previous[j - 1] + 1 : Math.max(previous[j], row[j - 1])
    }
    previous = row
  }
  return previous[b.length]
}

/**
 * How closely `spoken` follows `model`, from 0 to 1: twice the words they share in order over the words of both. A few
 * words misheard, changed or left out keep it high; a different answer to the same question brings it well down.
 */
export function readBackShare(spoken: string, model: string): number {
  const a = wordsOf(spoken)
  const b = wordsOf(model)
  if (a.length === 0 || b.length === 0) return 0
  return (2 * commonInOrder(a, b)) / (a.length + b.length)
}
