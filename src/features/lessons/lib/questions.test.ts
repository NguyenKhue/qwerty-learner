import { answerAfterCheck, gradeOf, isOlderCheck } from './questions'
import type { LessonAnswerResult } from '@/core/contract/lessonCheck'
import { describe, expect, it } from 'vitest'

const verdict = (overrides: Partial<LessonAnswerResult> = {}): LessonAnswerResult => ({
  correct: true,
  answersTask: true,
  corrected: "I'll take the bus.",
  why: 'Đúng.',
  ...overrides,
})

describe('gradeOf', () => {
  it('is "got it" only when the answer is right and fits the task', () => {
    expect(gradeOf(verdict())).toBe('got-it')
    expect(gradeOf(verdict({ correct: false }))).toBe('not-yet')
    expect(gradeOf(verdict({ answersTask: false }))).toBe('not-yet')
  })
})

describe('answerAfterCheck', () => {
  it('keeps the verdict with the text that was sent and grades the answer by it', () => {
    expect(answerAfterCheck({ text: "I'll take the bus." }, "I'll take the bus.", verdict({ correct: false }))).toEqual({
      text: "I'll take the bus.",
      grade: 'not-yet',
      ai: { result: verdict({ correct: false }), checkedText: "I'll take the bus." },
    })
  })

  it('keeps what the learner typed while the check ran', () => {
    const next = answerAfterCheck({ text: "I'll take the bus then." }, "I'll take the bus.", verdict())
    expect(next.text).toBe("I'll take the bus then.")
    expect(next.ai?.checkedText).toBe("I'll take the bus.")
  })
})

describe('isOlderCheck', () => {
  it('says when the answer changed after it was checked', () => {
    expect(isOlderCheck({ text: 'a' })).toBe(false)
    expect(isOlderCheck(answerAfterCheck({ text: 'a' }, 'a', verdict()))).toBe(false)
    expect(isOlderCheck(answerAfterCheck({ text: 'a b' }, 'a', verdict()))).toBe(true)
  })
})
