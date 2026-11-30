import type { PairHistory } from './history'
import { accuracy, recordAnswers } from './history'
import { describe, expect, it } from 'vitest'

describe('pair history', () => {
  it('appends answers to each contrast, newest last', () => {
    const h = recordAnswers({}, [
      { contrast: 'i-ɪ', correct: true },
      { contrast: 'æ-ɛ', correct: false },
      { contrast: 'i-ɪ', correct: false },
    ])
    expect(h).toEqual({ 'i-ɪ': [true, false], 'æ-ɛ': [false] })
  })

  it('keeps at most the newest 20 answers per contrast', () => {
    const answers = Array.from({ length: 20 }, (_, i) => ({ contrast: 'i-ɪ', correct: i === 0 }))
    const full = recordAnswers({}, answers)
    expect(full['i-ɪ']).toHaveLength(20)
    expect(full['i-ɪ'][0]).toBe(true)

    const capped = recordAnswers(full, [{ contrast: 'i-ɪ', correct: true }])
    expect(capped['i-ɪ']).toHaveLength(20)
    expect(capped['i-ɪ'][0]).toBe(false) // the oldest answer was dropped
    expect(capped['i-ɪ'][19]).toBe(true) // the newest answer is last
  })

  it('rounds accuracy to a whole percent', () => {
    expect(accuracy({ 'i-ɪ': [true, true, false] }, 'i-ɪ')).toBe(67)
    expect(accuracy({ 'i-ɪ': [true, false] }, 'i-ɪ')).toBe(50)
    expect(accuracy({ 'i-ɪ': [true, true] }, 'i-ɪ')).toBe(100)
  })

  it('returns null when a contrast has no answers', () => {
    expect(accuracy({}, 'i-ɪ')).toBeNull()
    expect(accuracy({ 'i-ɪ': [] }, 'i-ɪ')).toBeNull()
    expect(accuracy({ 'i-ɪ': [true] }, 'unknown')).toBeNull()
  })

  it('does not mutate the history it is given', () => {
    const h: PairHistory = { 'i-ɪ': [true] }
    const before = JSON.stringify(h)
    const next = recordAnswers(h, [
      { contrast: 'i-ɪ', correct: false },
      { contrast: 'æ-ɛ', correct: true },
    ])
    expect(JSON.stringify(h)).toBe(before)
    expect(h['æ-ɛ']).toBeUndefined()
    expect(next['i-ɪ']).toEqual([true, false])
  })
})
