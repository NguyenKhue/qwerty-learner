import { toItems } from './items'
import { isSavedResult, restoreResult, toSavedResult } from './result'
import type { DictationSentence } from './types'
import type { SentenceSummary } from '@/utils/sentences/session'
import { describe, expect, it } from 'vitest'

const sentence = (en: string, start: number, vi?: string): DictationSentence => ({ en, start, end: start + 2, ...(vi ? { vi } : {}) })
const sentences = [sentence('Hello there.', 0, 'Xin chào.'), sentence('How are you?', 2), sentence('Fine, thanks.', 4)]
const items = toItems(sentences)

const summary: SentenceSummary<(typeof items)[number]> = {
  completed: 3,
  typed: 30,
  wrong: 4,
  accuracy: 30 / 34,
  wpm: 42.5,
  ms: 9000,
  missed: [
    { item: items[2], typed: 12, wrong: 3, peeked: false, ms: 3000 },
    { item: items[0], typed: 10, wrong: 0, peeked: true, ms: 3000 },
  ],
  missedMore: 0,
}

describe('toSavedResult', () => {
  it('keeps the numbers and the sentences by position and English', () => {
    expect(toSavedResult(summary, [items[0], items[2]])).toEqual({
      completed: 3,
      typed: 30,
      wrong: 4,
      accuracy: 30 / 34,
      wpm: 42.5,
      ms: 9000,
      missed: [
        { index: 2, en: 'Fine, thanks.', wrong: 3, peeked: false },
        { index: 0, en: 'Hello there.', wrong: 0, peeked: true },
      ],
      missedMore: 0,
      retry: [
        { index: 0, en: 'Hello there.' },
        { index: 2, en: 'Fine, thanks.' },
      ],
    })
  })
})

describe('restoreResult', () => {
  const result = toSavedResult(summary, [items[0], items[2]])

  it('gives back the finish screen with the sentences as they are now', () => {
    const restored = restoreResult(result, sentences)
    expect(restored.summary).toMatchObject({ completed: 3, typed: 30, wrong: 4, wpm: 42.5, ms: 9000, missedMore: 0 })
    expect(restored.summary.missed.map((miss) => [miss.item, miss.wrong, miss.peeked])).toEqual([
      [items[2], 3, false],
      [items[0], 0, true],
    ])
    expect(restored.retry).toEqual([items[0], items[2]])
  })

  it('finds a sentence that moved by its English, after an earlier one was merged away', () => {
    const merged = [sentence('Hello there. How are you?', 0), sentence('Fine, thanks.', 4)]
    const restored = restoreResult(result, merged)
    expect(restored.summary.missed[0].item).toMatchObject({ index: 1, en: 'Fine, thanks.' })
    expect(restored.retry.map((item) => item.en)).toEqual(['Fine, thanks.'])
  })

  it('keeps a sentence to review that is gone with its saved English, and drops it from practice', () => {
    const restored = restoreResult(result, [sentence('Something else.', 0)])
    expect(restored.summary.missed.map((miss) => miss.item.en)).toEqual(['Fine, thanks.', 'Hello there.'])
    expect(restored.summary.missed[0].item.text).toBe('fine thanks')
    expect(restored.retry).toEqual([])
  })
})

describe('isSavedResult', () => {
  const result = toSavedResult(summary, [items[0]])

  it('accepts a saved result', () => {
    expect(isSavedResult(result)).toBe(true)
  })

  it('refuses a value of the wrong shape', () => {
    expect(isSavedResult(null)).toBe(false)
    expect(isSavedResult({ ...result, accuracy: 1.5 })).toBe(false)
    expect(isSavedResult({ ...result, wpm: Number.POSITIVE_INFINITY })).toBe(false)
    expect(isSavedResult({ ...result, completed: -1 })).toBe(false)
    expect(isSavedResult({ ...result, missed: [{ index: 0, en: 'x', wrong: 1 }] })).toBe(false)
    expect(isSavedResult({ ...result, retry: [{ index: 0.5, en: 'x' }] })).toBe(false)
    expect(isSavedResult({ ...result, missed: Array.from({ length: 51 }, () => result.missed[0]) })).toBe(false)
  })
})
