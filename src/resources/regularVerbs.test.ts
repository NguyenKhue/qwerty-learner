import { IRREGULAR_VERBS } from './irregularVerbs'
import { REGULAR_VERBS } from './regularVerbs'
import { describe, expect, it } from 'vitest'

const past = (base: string) => REGULAR_VERBS.find((v) => v.base === base)?.past

describe('REGULAR_VERBS', () => {
  it('has the list, each base once and none of the irregular verbs', () => {
    const bases = REGULAR_VERBS.map((v) => v.base)
    expect(new Set(bases).size).toBe(bases.length)
    expect(bases.length).toBeGreaterThanOrEqual(370)
    const irregular = new Set(IRREGULAR_VERBS.map((v) => v.base))
    expect(bases.filter((b) => irregular.has(b))).toEqual([])
  })

  it('fixes the PDF and spells the American way', () => {
    expect(past('unite')).toBe('united')
    expect(past('travel')).toBe('traveled')
    expect(past('stop')).toBe('stopped')
    expect(past('carry')).toBe('carried')
  })

  it('has lowercase forms ending in -ed, in alphabetical order', () => {
    for (const v of REGULAR_VERBS) {
      expect(v.base, v.base).toMatch(/^[a-z]+$/)
      expect(v.past, v.base).toMatch(/^[a-z]+ed$/)
    }
    const bases = REGULAR_VERBS.map((v) => v.base)
    expect(bases).toEqual([...bases].sort())
  })
})
