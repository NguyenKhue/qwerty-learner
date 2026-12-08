import type { Word } from '@/typings'
import type { ICardProgress } from '@/utils/db/record'
import type { QuizLength } from '@/utils/quiz/questions'
import { shuffle, transList } from '@/utils/quiz/questions'
import { isDue } from '@/utils/srs/queue'

/** A piece of text; `match` is true where it is the headword (masked in a meaning, highlighted in an example). */
export type Segment = { text: string; match: boolean }

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Splits text around the headword and its suffixes (crucial → Crucial, crucially), as whole words, any case. */
export function splitOnWord(text: string, headword: string): Segment[] {
  const word = headword.trim()
  if (word === '') return [{ text, match: false }]
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegExp(word)}\\p{L}*`, 'giu')
  const segments: Segment[] = []
  let last = 0
  for (const found of text.matchAll(pattern)) {
    const start = found.index ?? 0
    if (start > last) segments.push({ text: text.slice(last, start), match: false })
    segments.push({ text: found[0], match: true })
    last = start + found[0].length
  }
  if (last < text.length || segments.length === 0) segments.push({ text: text.slice(last), match: false })
  return segments
}

/** One meaning: its part of speech (`n.`, `adj.`, or '') and its text split around the headword. */
export type MeaningLine = { pos: string; segments: Segment[] }

export function meaningLines(word: Word): MeaningLine[] {
  return transList(word).map((meaning) => {
    const tag = /^([A-Za-z]{1,6}\.)\s*/.exec(meaning)
    const text = tag ? meaning.slice(tag[0].length) : meaning
    return { pos: tag ? tag[1] : '', segments: splitOnWord(text, word.name) }
  })
}

/** The set's askable words that have a card, de-duplicated by name (first wins). */
function studiedWords(words: Word[], cards: ICardProgress[]): { word: Word; card: ICardProgress }[] {
  const byWord = new Map<string, ICardProgress>()
  cards.forEach((card) => byWord.set(card.word, card))
  const seen = new Set<string>()
  const result: { word: Word; card: ICardProgress }[] = []
  words.forEach((word) => {
    if (seen.has(word.name)) return
    seen.add(word.name)
    const card = byWord.get(word.name)
    if (card && transList(word).length > 0) result.push({ word, card })
  })
  return result
}

export type RecallCounts = { due: number; studied: number }

export function recallCounts(words: Word[], cards: ICardProgress[], now: number): RecallCounts {
  const studied = studiedWords(words, cards)
  return { due: studied.filter((item) => isDue(item.card, now)).length, studied: studied.length }
}

/** Studied words to ask: due ones first (oldest due first), then the others at random, cut to the length. */
export function pickRecallWords(input: {
  words: Word[]
  cards: ICardProgress[]
  now: number
  length: QuizLength
  rng?: () => number
}): Word[] {
  const studied = studiedWords(input.words, input.cards)
  const due = studied.filter((item) => isDue(item.card, input.now)).sort((a, b) => (a.card.due || 0) - (b.card.due || 0))
  const rest = shuffle(
    studied.filter((item) => !isDue(item.card, input.now)),
    input.rng ?? Math.random,
  )
  const ordered = due.concat(rest).map((item) => item.word)
  return input.length === 'all' ? ordered : ordered.slice(0, input.length)
}

export function isDueWord(word: Word, cards: ICardProgress[], now: number): boolean {
  const card = cards.find((item) => item.word === word.name)
  return card !== undefined && isDue(card, now)
}

/** What the reveal shows besides the word: IPA and the first example, each null when the word has none. */
export type RevealInfo = { ipa: string | null; example: { segments: Segment[]; trans: string | null } | null }

export function revealInfo(word: Word): RevealInfo {
  const ipa = (word.usphone || word.ukphone || '').trim()
  const first = word.examples?.find((example) => typeof example?.text === 'string' && example.text.trim() !== '')
  return {
    ipa: ipa === '' ? null : ipa,
    example: first ? { segments: splitOnWord(first.text, word.name), trans: first.trans?.trim() || null } : null,
  }
}
