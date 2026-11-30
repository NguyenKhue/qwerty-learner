import type { PairQuestion } from './session'
import { buildRound, createPairSession, currentPairQuestion, isPairSessionDone, nextPair, pairSummary, pick, skip } from './session'
import type { SoundPair } from '@/resources/soundPairs'
import { describe, expect, it } from 'vitest'

const pair = (contrast: string, a: string, b: string): SoundPair => ({
  contrast,
  a: { word: a, ipa: a },
  b: { word: b, ipa: b },
})

const question = (contrast: string, a: string, b: string, answer: 'a' | 'b'): PairQuestion => ({
  pair: pair(contrast, a, b),
  answer,
})

describe('buildRound', () => {
  it('returns the requested number of questions', () => {
    const pairs = [pair('i-ɪ', 'sheep', 'ship'), pair('æ-ɛ', 'bad', 'bed')]
    expect(buildRound(pairs, 10, () => 0.5)).toHaveLength(10)
  })

  it('repeats a small set and never asks the same pair twice in a row', () => {
    const pairs = [pair('i-ɪ', 'sheep', 'ship'), pair('æ-ɛ', 'bad', 'bed')]
    const round = buildRound(pairs, 20, () => 0.25)
    expect(round).toHaveLength(20)
    for (let i = 1; i < round.length; i++) {
      expect(round[i].pair).not.toBe(round[i - 1].pair)
    }
  })

  it('takes the answer side from random', () => {
    const pairs = [pair('i-ɪ', 'sheep', 'ship')]
    expect(buildRound(pairs, 3, () => 0).map((q) => q.answer)).toEqual(['a', 'a', 'a'])
    expect(buildRound(pairs, 3, () => 0.999).map((q) => q.answer)).toEqual(['b', 'b', 'b'])
  })

  it('returns an empty round when there are no pairs', () => {
    expect(buildRound([], 10)).toEqual([])
  })
})

describe('pair session', () => {
  const questions: PairQuestion[] = [
    question('i-ɪ', 'sheep', 'ship', 'a'),
    question('æ-ɛ', 'bad', 'bed', 'b'),
    question('i-ɪ', 'seat', 'sit', 'a'),
  ]

  it('starts on the first question with nothing picked', () => {
    const s = createPairSession(questions)
    expect(currentPairQuestion(s)).toBe(questions[0])
    expect(s).toMatchObject({ index: 0, picked: null, results: [] })
    expect(isPairSessionDone(s)).toBe(false)
  })

  it('pick records one result and keeps the question until nextPair', () => {
    const s = pick(createPairSession(questions), 'a')
    expect(s.picked).toBe('a')
    expect(s.results).toEqual([{ question: questions[0], correct: true }])
    expect(currentPairQuestion(s)).toBe(questions[0])
  })

  it('a wrong pick is recorded as incorrect', () => {
    const s = pick(createPairSession(questions), 'b')
    expect(s.results[0].correct).toBe(false)
  })

  it('a second pick on the same question is ignored', () => {
    const answered = pick(createPairSession(questions), 'a')
    expect(pick(answered, 'b')).toBe(answered)
  })

  it('skip moves on without recording a result', () => {
    const skipped = skip(createPairSession(questions))
    expect(skipped.results).toEqual([])
    expect(skipped.picked).toBeNull()
    expect(currentPairQuestion(skipped)).toBe(questions[1])
  })

  it('skip is ignored after a pick', () => {
    const answered = pick(createPairSession(questions), 'a')
    expect(skip(answered)).toBe(answered)
  })

  it('nextPair is ignored until a pick, then moves on once', () => {
    const s = createPairSession(questions)
    expect(nextPair(s)).toBe(s)
    const moved = nextPair(pick(s, 'a'))
    expect(currentPairQuestion(moved)).toBe(questions[1])
    expect(moved.picked).toBeNull()
    expect(nextPair(moved)).toBe(moved)
  })

  it('completes after the last question and ignores further input', () => {
    let s = createPairSession([questions[0]])
    s = nextPair(pick(s, 'a'))
    expect(isPairSessionDone(s)).toBe(true)
    expect(currentPairQuestion(s)).toBeUndefined()
    expect(pick(s, 'a')).toBe(s)
    expect(skip(s)).toBe(s)
    expect(nextPair(s)).toBe(s)
  })

  it('summarises per contrast in SOUND_CONTRASTS order and lists distinct missed pairs', () => {
    const round: PairQuestion[] = [
      question('æ-ɛ', 'bad', 'bed', 'a'),
      question('i-ɪ', 'sheep', 'ship', 'a'),
      question('æ-ɛ', 'bad', 'bed', 'a'),
      question('i-ɪ', 'seat', 'sit', 'a'),
    ]
    let s = createPairSession(round)
    s = nextPair(pick(s, 'b')) // æ-ɛ wrong
    s = nextPair(pick(s, 'b')) // i-ɪ wrong
    s = nextPair(pick(s, 'a')) // æ-ɛ right
    s = nextPair(pick(s, 'a')) // i-ɪ right
    const summary = pairSummary(s)
    expect(summary.total).toBe(4)
    expect(summary.correct).toBe(2)
    expect(summary.byContrast).toEqual([
      { contrast: 'i-ɪ', correct: 1, total: 2 },
      { contrast: 'æ-ɛ', correct: 1, total: 2 },
    ])
    expect(summary.missed).toEqual([pair('æ-ɛ', 'bad', 'bed'), pair('i-ɪ', 'sheep', 'ship')])
  })

  it('does not count skipped questions in the summary', () => {
    let s = createPairSession(questions)
    s = nextPair(pick(s, 'a'))
    s = skip(s)
    const summary = pairSummary(s)
    expect(summary.total).toBe(1)
    expect(summary.correct).toBe(1)
  })

  it('does not mutate the previous session', () => {
    const s = createPairSession(questions)
    const before = JSON.stringify(s)
    pick(s, 'a')
    expect(JSON.stringify(s)).toBe(before)
  })
})
