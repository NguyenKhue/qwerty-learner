import { draftLine } from './draft-ipa'
import { describe, expect, it } from 'vitest'

const dict = { i: ['aɪ'], we: ['wi'], live: ['laɪv', 'lɪv'], here: ['hir'], music: ['ˈmjuzɪk'] }

describe('draftLine', () => {
  it('drafts the verb "live" as /lɪv/, though CMUdict lists the adjective first', () => {
    expect(draftLine('I live here.', dict)).toBe('aɪ lɪv hir.')
    expect(draftLine('We live here.', dict)).toBe('wi lɪv hir.')
  })
})
