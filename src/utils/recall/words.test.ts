import { isDueWord, meaningLines, pickRecallWords, recallCounts, revealInfo, splitOnWord } from './words'
import type { ICardProgress } from '@/core/records'
import type { Word } from '@/core/typings'
import { describe, expect, it } from 'vitest'

const w = (name: string, ...trans: string[]): Word => ({ name, trans, usphone: '', ukphone: '' })

const card = (word: string, due: number): ICardProgress => ({
  dict: 'custom:test',
  word,
  state: 'review',
  due,
  interval: 3,
  ease: 2.5,
  reps: 2,
  lapses: 0,
  firstSeen: 0,
  lastReviewed: 0,
})

// Small seeded generator so the "random" order is reproducible
const seeded = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296
  return seed / 4294967296
}

describe('splitOnWord', () => {
  it('matches the headword and its suffixes, any case, whole words only', () => {
    expect(splitOnWord('Crucial step, crucially important', 'crucial')).toEqual([
      { text: 'Crucial', match: true },
      { text: ' step, ', match: false },
      { text: 'crucially', match: true },
      { text: ' important', match: false },
    ])
    expect(splitOnWord('start the art', 'art')).toEqual([
      { text: 'start the ', match: false },
      { text: 'art', match: true },
    ])
  })

  it('matches a phrase headword and escapes regex characters', () => {
    expect(splitOnWord('(carbon footprint) khí thải', 'carbon footprint')[1]).toEqual({ text: 'carbon footprint', match: true })
    expect(() => splitOnWord('c++ code', 'c++')).not.toThrow()
  })

  it('returns the whole text unmatched for an empty headword or no match', () => {
    expect(splitOnWord('dấu chân', 'footprint')).toEqual([{ text: 'dấu chân', match: false }])
    expect(splitOnWord('abc', '')).toEqual([{ text: 'abc', match: false }])
  })
})

describe('meaningLines', () => {
  it('splits the part of speech from each meaning', () => {
    const lines = meaningLines(w('footprint', 'n. dấu chân', '(digital footprint) dấu vết'))
    expect(lines[0].pos).toBe('n.')
    expect(lines[0].segments).toEqual([{ text: 'dấu chân', match: false }])
    expect(lines[1].pos).toBe('')
    expect(lines[1].segments.some((s) => s.match)).toBe(true)
  })

  it('tolerates malformed meanings', () => {
    const odd = { name: 'x', trans: 'adj. lạ' as unknown as string[], usphone: '', ukphone: '' }
    expect(meaningLines(odd)).toEqual([{ pos: 'adj.', segments: [{ text: 'lạ', match: false }] }])
  })
})

// a due at 100, b due at 50, c due far in the future, d has no card; now = 1000
const words = [w('a', 'n. một'), w('b', 'n. hai'), w('c', 'n. ba'), w('d', 'n. bốn')]
const cards = [card('a', 100), card('b', 50), card('c', 10_000_000)]

describe('pickRecallWords', () => {
  it('asks only words with a card, due ones first by due date, then the rest', () => {
    const picked = pickRecallWords({ words, cards, now: 1000, length: 'all', rng: seeded(1) }).map((x) => x.name)
    expect(picked).toEqual(['b', 'a', 'c'])
  })

  it('honours the length and skips words without a meaning or repeated names', () => {
    const many = Array.from({ length: 25 }, (_, i) => w(`w${i}`, `n. nghĩa ${i}`))
    const manyCards = many.map((x) => card(x.name, 10_000_000))
    const ten = pickRecallWords({ words: many, cards: manyCards, now: 1000, length: 10, rng: seeded(2) })
    expect(new Set(ten.map((x) => x.name)).size).toBe(10)

    const messy = [w('a', 'n. một'), w('a', 'n. lặp'), w('e')]
    const picked = pickRecallWords({ words: messy, cards: [card('a', 1), card('e', 1)], now: 1000, length: 'all' })
    expect(picked.map((x) => x.name)).toEqual(['a'])
    expect(picked[0].trans).toEqual(['n. một'])
  })
})

describe('recallCounts / isDueWord', () => {
  it('counts due and studied words of the set, ignoring cards of words that left it', () => {
    expect(recallCounts(words, cards.concat(card('gone', 0)), 1000)).toEqual({ due: 2, studied: 3 })
  })

  it('says whether a word is due now', () => {
    expect(isDueWord(words[0], cards, 1000)).toBe(true)
    expect(isDueWord(words[2], cards, 1000)).toBe(false)
    expect(isDueWord(words[3], cards, 1000)).toBe(false)
  })
})

describe('revealInfo', () => {
  it('gives null IPA and null example when the word has none', () => {
    expect(revealInfo({ name: 'x', trans: ['取消'], usphone: '', ukphone: '' })).toEqual({ ipa: null, example: null })
  })

  it('uses usphone, then ukphone, and marks the headword in the first example', () => {
    const info = revealInfo({ ...w('footprint', 'n. x'), usphone: 'ˈfʊtˌprɪnt', examples: [{ text: 'A small footprint.', trans: 'Nhỏ.' }] })
    expect(info.ipa).toBe('ˈfʊtˌprɪnt')
    expect(info.example?.segments.find((s) => s.match)?.text).toBe('footprint')
    expect(info.example?.trans).toBe('Nhỏ.')
    expect(revealInfo({ ...w('x'), ukphone: 'eks' }).ipa).toBe('eks')
    expect(revealInfo({ ...w('x'), examples: [{ text: 'An x.' }] }).example?.trans).toBeNull()
  })
})
