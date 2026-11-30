import { IRREGULAR_VERBS, type IrregularVerb, VERB_GROUPS, verbGroup } from './irregularVerbs'
import { describe, expect, it } from 'vitest'

const verb = (base: string, past: string, participle: string): IrregularVerb => ({
  base,
  past: [past],
  participle: [participle],
  meaning: '',
})
const find = (base: string) => {
  const found = IRREGULAR_VERBS.find((v) => v.base === base)
  if (!found) throw new Error(`${base} is missing`)
  return found
}

describe('verbGroup', () => {
  it('derives the group from the first variants', () => {
    expect(verbGroup(verb('cut', 'cut', 'cut'))).toBe('aaa')
    expect(verbGroup(verb('buy', 'bought', 'bought'))).toBe('abb')
    expect(verbGroup(verb('come', 'came', 'come'))).toBe('aba')
    expect(verbGroup(verb('beat', 'beat', 'beaten'))).toBe('aab')
    expect(verbGroup(verb('sing', 'sang', 'sung'))).toBe('abc')
  })
})

describe('IRREGULAR_VERBS', () => {
  it('keeps the list without the dropped verbs, about 140 of them, each base once', () => {
    const bases = IRREGULAR_VERBS.map((v) => v.base)
    expect(new Set(bases).size).toBe(bases.length)
    expect(bases.length).toBeGreaterThanOrEqual(135)
    for (const dropped of ['abide', 'beget', 'can', 'shit', 'smite', 'tread', 'slay', 'shrive']) expect(bases).not.toContain(dropped)
  })

  it('has American forms and the variants of the list', () => {
    expect(find('go')).toMatchObject({ past: ['went'], participle: ['gone'] })
    expect(find('get').participle).toEqual(['gotten', 'got'])
    expect(find('be').past).toEqual(['was', 'were'])
    expect(find('burn').past).toEqual(['burned', 'burnt'])
    expect(find('forbid').past).toEqual(['forbade', 'forbad'])
    expect(find('broadcast').past).toEqual(['broadcast', 'broadcasted'])
  })

  it('gives every verb a Vietnamese meaning and lowercase forms', () => {
    for (const v of IRREGULAR_VERBS) {
      expect(v.meaning.trim(), v.base).not.toBe('')
      expect(v.past.length, v.base).toBeGreaterThan(0)
      expect(v.participle.length, v.base).toBeGreaterThan(0)
      for (const form of [v.base, ...v.past, ...v.participle]) expect(form, v.base).toMatch(/^[a-z]+$/)
    }
  })

  it('is ordered by group, in the order of VERB_GROUPS', () => {
    const order = VERB_GROUPS.map((g) => g.id)
    const ranks = IRREGULAR_VERBS.map((v) => order.indexOf(verbGroup(v)))
    expect(ranks.every((rank) => rank >= 0)).toBe(true)
    expect(ranks).toEqual([...ranks].sort((a, b) => a - b))
  })
})

describe('VERB_GROUPS', () => {
  it('names the five patterns with an example and a tip', () => {
    expect(VERB_GROUPS.map((g) => [g.id, g.name])).toEqual([
      ['aaa', 'A – A – A'],
      ['abb', 'A – B – B'],
      ['aba', 'A – B – A'],
      ['aab', 'A – A – B'],
      ['abc', 'A – B – C'],
    ])
    for (const g of VERB_GROUPS) {
      expect(g.example, g.id).not.toBe('')
      expect(g.tip, g.id).not.toBe('')
    }
  })
})
