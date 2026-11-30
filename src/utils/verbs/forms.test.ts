import { formsText, isBlankForms, isRightForm, isRightForms, verbsInGroup } from './forms'
import { IRREGULAR_VERBS, verbGroup } from '@/resources/irregularVerbs'
import { describe, expect, it } from 'vitest'

const go = { base: 'go', past: ['went'], participle: ['gone'], meaning: 'đi' }

describe('isRightForm', () => {
  it('ignores spaces and capitals', () => {
    expect(isRightForm(' Went ', ['went'])).toBe(true)
  })
  it('accepts any variant', () => {
    expect(isRightForm('burnt', ['burned', 'burnt'])).toBe(true)
  })
  it('accepts several variants separated by slashes, all of them right', () => {
    expect(isRightForm('was/were', ['was', 'were'])).toBe(true)
    expect(isRightForm('burned / burnt', ['burned', 'burnt'])).toBe(true)
    expect(isRightForm('was/been', ['was', 'were'])).toBe(false)
  })
  it('rejects blank and wrong answers', () => {
    expect(isRightForm('', ['went'])).toBe(false)
    expect(isRightForm(' / ', ['went'])).toBe(false)
    expect(isRightForm('goed', ['went'])).toBe(false)
  })
})

describe('isRightForms', () => {
  it('needs both forms right', () => {
    expect(isRightForms(go, { past: 'went', participle: 'gone' })).toBe(true)
    expect(isRightForms(go, { past: 'went', participle: 'went' })).toBe(false)
  })
})

describe('isBlankForms', () => {
  it('is true when either form is blank', () => {
    expect(isBlankForms({ past: 'went', participle: '  ' })).toBe(true)
    expect(isBlankForms({ past: '', participle: 'gone' })).toBe(true)
    expect(isBlankForms({ past: 'went', participle: 'gone' })).toBe(false)
  })
})

describe('formsText', () => {
  it('joins variants with a slash', () => {
    expect(formsText(['burned', 'burnt'])).toBe('burned/burnt')
    expect(formsText(['went'])).toBe('went')
  })
})

describe('verbsInGroup', () => {
  it('keeps the verbs of one group, or all of them', () => {
    const aba = verbsInGroup('aba')
    expect(aba.length).toBeGreaterThan(0)
    expect(aba.every((v) => verbGroup(v) === 'aba')).toBe(true)
    expect(verbsInGroup('all')).toHaveLength(IRREGULAR_VERBS.length)
  })
})
