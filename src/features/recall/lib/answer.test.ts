import { checkAnswer, diffLetters, gradeFor, hintCells, normalizeAnswer } from './answer'
import { describe, expect, it } from 'vitest'

describe('normalizeAnswer / checkAnswer', () => {
  it('normalizes case, outer spaces, repeated inner spaces and curly apostrophes', () => {
    expect(normalizeAnswer('  Carbon   Footprint ')).toBe('carbon footprint')
    expect(checkAnswer('don’t', "don't")).toBe(true)
    expect(checkAnswer(' Rigorous ', 'rigorous')).toBe(true)
  })

  it('needs every letter, space and hyphen right', () => {
    expect(checkAnswer('rigorus', 'rigorous')).toBe(false)
    expect(checkAnswer('followup', 'follow-up')).toBe(false)
    expect(checkAnswer('lookup', 'look up')).toBe(false)
    expect(checkAnswer('', 'a')).toBe(false)
  })
})

describe('diffLetters', () => {
  it('diffs a missing letter and a wrong letter', () => {
    const { cells, leadingExtra } = diffLetters('rigoruz', 'rigorous')
    expect(cells.map((c) => c.state)).toEqual(['ok', 'ok', 'ok', 'ok', 'ok', 'missing', 'ok', 'wrong'])
    expect(cells.map((c) => c.char).join('')).toBe('rigorous')
    expect(cells[7].typed).toBe('z')
    expect(leadingExtra).toBe('')
  })

  it('puts an extra letter after the cell it follows, or before the first one', () => {
    const { cells } = diffLetters('exxhausted', 'exhausted')
    expect(cells.every((c) => c.state === 'ok')).toBe(true)
    expect(cells.filter((c) => c.extra).map((c) => c.extra)).toEqual(['x'])
    expect(diffLetters('xcat', 'cat').leadingExtra).toBe('x')
  })

  it('marks everything right for a right answer, ignoring case', () => {
    expect(diffLetters('FootPrint', 'footprint').cells.every((c) => c.state === 'ok')).toBe(true)
  })

  it('keeps spaces and punctuation of a phrase as given cells', () => {
    const { cells } = diffLetters('carbon footprint', 'carbon footprint')
    expect(cells[6]).toEqual({ char: ' ', state: 'given' })
    expect(diffLetters('follow-up', 'follow-up').cells[6]).toEqual({ char: '-', state: 'given' })
    // a space or hyphen the learner left out is shown as missing, so the cells never look all right under a wrong verdict
    expect(diffLetters('followup', 'follow-up').cells[6]).toEqual({ char: '-', state: 'missing' })
    expect(diffLetters('lookup', 'look up').cells[4]).toEqual({ char: ' ', state: 'missing' })
  })

  it('shows every letter as missing when nothing was typed', () => {
    expect(diffLetters('', 'cat').cells.map((c) => c.state)).toEqual(['missing', 'missing', 'missing'])
  })
})

describe('hintCells', () => {
  it('shows the first letter, empty slots, and gaps for spaces', () => {
    expect(hintCells('look up').map((c) => c.kind)).toEqual(['given', 'empty', 'empty', 'empty', 'gap', 'empty', 'empty'])
    expect(hintCells('look up')[0]).toEqual({ char: 'l', kind: 'given' })
    expect(hintCells('follow-up')[6]).toEqual({ char: '-', kind: 'given' })
    expect(hintCells('cat')[1]).toEqual({ char: null, kind: 'empty' })
  })
})

describe('gradeFor', () => {
  it('wrong → false, right → true, right with hint → null', () => {
    expect(gradeFor(false, false)).toBe(false)
    expect(gradeFor(false, true)).toBe(false)
    expect(gradeFor(true, false)).toBe(true)
    expect(gradeFor(true, true)).toBeNull()
  })
})
