import { EMAIL_PARTS, EMAIL_PHRASES, EMAIL_SITUATIONS, situationColumns } from './emailPhrases'
import { displayText, expansions, parsePhrase } from '@/features/email/lib/markup'
import { describe, expect, it } from 'vitest'

const situationIds = EMAIL_SITUATIONS.map((s) => s.id)

describe('EMAIL_SITUATIONS', () => {
  it('lists the situations in the PDF order under known parts', () => {
    for (const s of EMAIL_SITUATIONS) expect(EMAIL_PARTS, s.id).toContain(s.part)
    expect(new Set(situationIds).size).toBe(situationIds.length)
    expect(situationIds[0]).toBe('beginning')
    const partRanks = EMAIL_SITUATIONS.map((s) => EMAIL_PARTS.indexOf(s.part))
    expect(partRanks).toEqual([...partRanks].sort((a, b) => a - b))
  })

  it('has the situations of the whole PDF', () => {
    for (const id of [
      'beginning',
      'closing',
      'basics',
      'writing-styles',
      'formal-words',
      'direct-indirect',
      'negotiating',
      'checking-understanding',
      'meetings',
      'invitations',
      'request-information',
      'giving-information',
      'making-order',
      'confirming-order',
      'asking-payment',
      'complaints',
      'apologies',
      'being-friendly',
      'asking-advice',
      'giving-advice',
      'suggestions',
      'special-situations',
      'job-application',
      'reports',
      'linking-words',
      'balanced-style',
    ])
      expect(situationIds).toContain(id)
  })

  it('names the columns of a two-register situation', () => {
    const direct = EMAIL_SITUATIONS.find((s) => s.id === 'direct-indirect')
    expect(direct && situationColumns(direct)).toEqual({ formal: 'Indirect / polite', informal: 'Direct' })
    const meetings = EMAIL_SITUATIONS.find((s) => s.id === 'meetings')
    expect(meetings && situationColumns(meetings)).toEqual({ formal: 'Formal', informal: 'Informal' })
  })
})

describe('EMAIL_PHRASES', () => {
  it('has the phrases of the PDF', () => {
    expect(EMAIL_PHRASES.length).toBeGreaterThanOrEqual(400)
  })

  it('gives every phrase a known situation, a unique id, a meaning and valid markup', () => {
    for (const p of EMAIL_PHRASES) {
      expect(situationIds, p.id).toContain(p.situation)
      expect(p.vi.trim(), p.id).not.toBe('')
      expect(p.function.trim(), p.id).not.toBe('')
      expect(p.text, p.id).not.toMatch(/[…’‘“”]/)
      expect(p.text.replace(/\{[^}]*\}/g, ''), p.id).not.toContain('/')
      expect(() => parsePhrase(p.text), p.id).not.toThrow()
      expect(
        expansions(p.text).every((words) => words.length > 0),
        p.id,
      ).toBe(true)
    }
    const ids = EMAIL_PHRASES.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has unique display texts, so each is one card', () => {
    const texts = EMAIL_PHRASES.map((p) => displayText(p.text))
    const repeated = texts.filter((text, i) => texts.indexOf(text) !== i)
    expect(repeated).toEqual([])
  })

  it('pairs a formal phrase with an informal one, both ways', () => {
    const byId = new Map(EMAIL_PHRASES.map((p) => [p.id, p]))
    for (const p of EMAIL_PHRASES.filter((x) => x.pair)) {
      const other = byId.get(p.pair as string)
      expect(other?.pair, p.id).toBe(p.id)
      expect([p.register, other?.register].sort(), p.id).toEqual(['formal', 'informal'])
    }
  })

  it('uses neutral only in one-register situations', () => {
    for (const s of EMAIL_SITUATIONS) {
      const registers = new Set(EMAIL_PHRASES.filter((p) => p.situation === s.id).map((p) => p.register))
      if (registers.has('neutral')) expect([...registers], s.id).toEqual(['neutral'])
    }
  })

  it('fixes the PDF typos', () => {
    const all = EMAIL_PHRASES.map((p) => p.text).join('\n')
    for (const typo of ['We can delivery', 'after hat', 'We could appreciate', 'this mater', 'not yet receive ', ' discus '])
      expect(all).not.toContain(typo)
  })
})
