import type { WordExample } from '@/core/typings'

export const PAGE_SIZE = 50

// `examples` is a list for stored words and the raw `sentence | translation` text for rows being edited
type Searchable = { name: string; trans: string | string[]; detail?: string; examples?: WordExample[] | string }

/** Lowercase, without Vietnamese diacritics (đ becomes d) and with single spaces, so "nghiem ngat" finds "Nghiêm ngặt". */
export function normalizeForSearch(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd').toLowerCase().replace(/\s+/g, ' ').trim()
}

/**
 * Positions (in the original list) of the entries that contain every term of the query in their word, meanings, detail or example
 * sentences. An empty query keeps everything, in list order. Positions, not copies, so an edit made on a filtered list can be written
 * back to the right entry.
 *
 * With a query, the best matches come first: the word itself (exact, then starting with the query, then containing every term), then
 * words whose meanings have every term, then the ones found only in the detail or the examples. Entries of the same rank keep their
 * list order.
 */
export function filterIndexes(items: Searchable[], query: string): number[] {
  const normalizedQuery = normalizeForSearch(query)
  const terms = normalizedQuery.split(' ').filter((term) => term !== '')
  if (terms.length === 0) return items.map((_, index) => index)

  const hasAll = (text: string) => terms.every((term) => text.indexOf(term) !== -1)
  const ranked: { index: number; rank: number }[] = []
  items.forEach((item, index) => {
    const name = normalizeForSearch(item.name)
    const meanings = normalizeForSearch(Array.isArray(item.trans) ? item.trans.join(' ') : item.trans)
    const examples =
      typeof item.examples === 'string'
        ? item.examples
        : (item.examples ?? []).map((example) => `${example.text} ${example.trans ?? ''}`).join(' ')
    const rest = normalizeForSearch(`${item.detail ?? ''} ${examples}`)
    if (!hasAll(`${name} ${meanings} ${rest}`)) return
    let rank = 5
    if (name === normalizedQuery) rank = 0
    else if (name.startsWith(normalizedQuery)) rank = 1
    else if (hasAll(name)) rank = 2
    else if (hasAll(meanings)) rank = 3
    else if (hasAll(`${name} ${meanings}`)) rank = 4
    ranked.push({ index, rank })
  })
  // Array.prototype.sort is stable, so equal ranks stay in list order
  return ranked.sort((a, b) => a.rank - b.rank).map((entry) => entry.index)
}

/** How many entries to show after asking for one more page (starting from `current`, never beyond `total`). */
export function visibleCount(current: number, total: number): number {
  return Math.min(total, current + PAGE_SIZE)
}
