import { checkChoices, checkTick, firstLetters, gapCount, isRightGap, normalizeAnswer, parseGapText } from '@/utils/lessons/check'
import { describe, expect, it } from 'vitest'

describe('parseGapText', () => {
  it('splits text and gaps', () => {
    expect(parseGapText('how to [type] on a keyboard')).toEqual([
      { kind: 'text', text: 'how to ' },
      { kind: 'gap', answers: ['type'], index: 0 },
      { kind: 'text', text: ' on a keyboard' },
    ])
  })

  it('numbers the gaps from zero', () => {
    expect(parseGapText('a [flexible|flexi] [schedule]').flatMap((p) => (p.kind === 'gap' ? [p.index] : []))).toEqual([0, 1])
  })
})

describe('gapCount', () => {
  it('counts every gap', () => {
    expect(gapCount('[a] and [b|c]')).toBe(2)
  })
})

describe('normalizeAnswer', () => {
  it('ignores case and outer spaces and collapses inner spaces', () => {
    expect(normalizeAnswer('  Turn   On ')).toBe('turn on')
  })

  it('straightens smart apostrophes and quotes', () => {
    expect(normalizeAnswer('don’t')).toBe("don't")
    expect(normalizeAnswer('“Hello”')).toBe('"hello"')
  })
})

describe('isRightGap', () => {
  it('accepts different case and surrounding spaces', () => {
    expect(isRightGap(' Turn On ', ['turn on'])).toBe(true)
  })

  it('accepts a smart apostrophe', () => {
    expect(isRightGap('don’t', ["don't"])).toBe(true)
  })

  it('accepts extra spaces between words', () => {
    expect(isRightGap('turn  on', ['turn on'])).toBe(true)
  })

  it('rejects an empty answer', () => {
    expect(isRightGap('', ['type'])).toBe(false)
  })

  it('accepts any of several answers', () => {
    expect(isRightGap('flexi', ['flexible', 'flexi'])).toBe(true)
  })
})

describe('firstLetters', () => {
  it('gives the first letter of every word', () => {
    expect(firstLetters('deal with conflict')).toBe('d w c')
  })
})

describe('checkTick', () => {
  it('marks each item right or wrong', () => {
    expect(checkTick([true, false, true], [{ correct: true }, { correct: true }, { correct: false }])).toEqual([true, false, false])
  })
})

describe('checkChoices', () => {
  it('marks a missing choice wrong', () => {
    expect(checkChoices(['the US', null, 'South Korea'], ['the US', 'not mentioned', 'South Korea'])).toEqual([true, false, true])
  })

  it('checks yes-no choices', () => {
    expect(checkChoices([true, false], [true, true])).toEqual([true, false])
  })
})
