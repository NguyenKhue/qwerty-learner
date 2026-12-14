import type { Word } from '@/core/typings'

export type IpaDict = Record<string, string[]>
export type ReadItem = { word: Word; ipa: string }
export type ReadResult = { item: ReadItem; typed: string; correct: boolean }
export type ReadSession = { items: ReadItem[]; index: number; checked: ReadResult | null; results: ReadResult[] }

/** A single word written with letters and an optional apostrophe, such as "don't" or "English". */
const DRILLABLE = /^[A-Za-z]+(?:'[A-Za-z]+)?$/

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

/** Looks a word up without ever falling through to `Object.prototype` for keys like "constructor". */
function pronunciationsOf(dict: IpaDict, word: string): string[] | undefined {
  return Object.hasOwn(dict, word) ? dict[word] : undefined
}

/**
 * Keeps the single words that have a pronunciation in `dict`, in input order. Names are looked up lowercase, the
 * first pronunciation is used, and the first occurrence of each lowercase name wins.
 */
export function drillableItems(words: Word[], dict: IpaDict): ReadItem[] {
  const seen = new Set<string>()
  const items: ReadItem[] = []
  for (const word of words) {
    const name = word.name.trim()
    if (!DRILLABLE.test(name)) continue
    const key = name.toLowerCase()
    if (seen.has(key)) continue
    const pronunciations = pronunciationsOf(dict, key)
    const ipa = pronunciations?.[0]
    if (ipa === undefined) continue
    seen.add(key)
    items.push({ word, ipa })
  }
  return items
}

/** Shuffles `items` and takes `length` of them, capped at the number of items and never repeating one. */
export function buildReadRound(items: ReadItem[], length: number, random: () => number = Math.random): ReadItem[] {
  const count = Math.max(0, Math.floor(length))
  return shuffle(items, random).slice(0, Math.min(count, items.length))
}

/** True when the typed word is the item's word, or another word pronounced with the item's shown IPA. */
export function isRightAnswer(typed: string, item: ReadItem, dict: IpaDict): boolean {
  const answer = typed.trim().toLowerCase()
  if (answer === '') return false
  if (answer === item.word.name.trim().toLowerCase()) return true
  const pronunciations = pronunciationsOf(dict, answer)
  return pronunciations !== undefined && pronunciations.includes(item.ipa)
}

export function createReadSession(items: ReadItem[]): ReadSession {
  return { items, index: 0, checked: null, results: [] }
}

export function currentReadItem(s: ReadSession): ReadItem | undefined {
  return s.items[s.index]
}

export function isReadSessionDone(s: ReadSession): boolean {
  return s.index >= s.items.length
}

/** Checks the typed answer once. Ignored when finished, already checked, or the input is blank. */
export function check(s: ReadSession, typed: string, dict: IpaDict): ReadSession {
  const item = currentReadItem(s)
  const trimmed = typed.trim()
  if (!item || s.checked !== null || trimmed === '') return s
  const result: ReadResult = { item, typed: trimmed, correct: isRightAnswer(trimmed, item, dict) }
  return { ...s, checked: result, results: s.results.concat(result) }
}

/** Gives up on the current item and records it as wrong. Ignored when finished or already checked. */
export function reveal(s: ReadSession): ReadSession {
  const item = currentReadItem(s)
  if (!item || s.checked !== null) return s
  const result: ReadResult = { item, typed: '', correct: false }
  return { ...s, checked: result, results: s.results.concat(result) }
}

/** Moves to the next item. Ignored until the current item has been checked. */
export function nextRead(s: ReadSession): ReadSession {
  if (isReadSessionDone(s) || s.checked === null) return s
  return { ...s, index: s.index + 1, checked: null }
}

/** Score and the distinct items answered wrong, in the order they were missed. */
export function readSummary(s: ReadSession): { total: number; correct: number; missed: ReadItem[] } {
  let correct = 0
  const missedKeys = new Set<string>()
  const missed: ReadItem[] = []
  for (const result of s.results) {
    if (result.correct) {
      correct += 1
    } else {
      const key = result.item.word.name.trim().toLowerCase()
      if (!missedKeys.has(key)) {
        missedKeys.add(key)
        missed.push(result.item)
      }
    }
  }
  return { total: s.results.length, correct, missed }
}
