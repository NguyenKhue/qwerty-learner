import { buildRound, checkAnswer, createDrill, currentItem, drillSummary, isDrillDone, nextItem, revealAnswer } from './session'
import { describe, expect, it } from 'vitest'

const items = ['a', 'b', 'c']
const same = (item: string, answer: string) => item === answer

describe('buildRound', () => {
  it('caps the round at the items there are, never repeating one', () => {
    const round = buildRound(items, 10, () => 0)
    expect(round).toHaveLength(3)
    expect(new Set(round).size).toBe(3)
  })
  it('takes every item for All and the length otherwise', () => {
    expect(new Set(buildRound(items, 'all')).size).toBe(3)
    const many = Array.from({ length: 25 }, (_, i) => String(i))
    expect(new Set(buildRound(many, 20)).size).toBe(20)
    expect(buildRound([], 10)).toEqual([])
  })
})

describe('drill session', () => {
  it('checks an answer once, then moves on', () => {
    let s = createDrill<string, string>(items)
    expect(currentItem(s)).toBe('a')
    s = checkAnswer(s, 'x', same)
    expect(s.checked).toEqual({ item: 'a', answer: 'x', correct: false })
    expect(checkAnswer(s, 'a', same)).toBe(s)
    s = nextItem(s)
    expect(currentItem(s)).toBe('b')
    expect(s.checked).toBeNull()
  })

  it('does not move on before the item is checked', () => {
    const s = createDrill<string, string>(items)
    expect(nextItem(s)).toBe(s)
  })

  it('counts a revealed item as wrong with no answer', () => {
    const s = revealAnswer(createDrill<string, string>(items))
    expect(s.checked).toEqual({ item: 'a', answer: null, correct: false })
    expect(revealAnswer(s)).toBe(s)
  })

  it('ends after the last item and ignores answers then', () => {
    let s = createDrill<string, string>(['a'])
    s = nextItem(checkAnswer(s, 'a', same))
    expect(isDrillDone(s)).toBe(true)
    expect(checkAnswer(s, 'a', same)).toBe(s)
    expect(revealAnswer(s)).toBe(s)
  })

  it('sums up the score and the distinct items missed, in order', () => {
    let s = createDrill<string, string>(['a', 'b', 'a'])
    s = nextItem(checkAnswer(s, 'x', same))
    s = nextItem(revealAnswer(s))
    s = checkAnswer(s, 'y', same)
    expect(drillSummary(s, (i) => i)).toEqual({ total: 3, correct: 0, missed: ['a', 'b'] })
  })
})
