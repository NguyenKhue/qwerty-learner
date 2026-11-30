import { cardName, switchPool, writePool } from './pool'
import type { EmailPhrase } from '@/resources/emailPhrases'
import { describe, expect, it } from 'vitest'

const phrase = (id: string, situation: string, register: EmailPhrase['register'], pair?: string): EmailPhrase => ({
  id,
  situation,
  function: 'Requests',
  register,
  text: `Phrase {${id}|other}.`,
  vi: 'nghĩa',
  pair,
})

const phrases: EmailPhrase[] = [
  phrase('f1', 'basics', 'formal', 'i1'),
  phrase('i1', 'basics', 'informal', 'f1'),
  phrase('f2', 'basics', 'formal'),
  phrase('f3', 'meetings', 'formal', 'i3'),
  phrase('i3', 'meetings', 'informal', 'f3'),
  phrase('n1', 'linking', 'neutral'),
]

describe('writePool', () => {
  it('keeps every register, neutral included, for Both', () => {
    expect(writePool(phrases, 'all', 'both')).toHaveLength(phrases.length)
  })
  it('keeps one register and one situation when asked', () => {
    expect(writePool(phrases, 'all', 'formal').map((q) => q.phrase.id)).toEqual(['f1', 'f2', 'f3'])
    expect(writePool(phrases, 'basics', 'informal').map((q) => q.phrase.id)).toEqual(['i1'])
  })
  it('is empty when the situation has nothing in that register', () => {
    expect(writePool(phrases, 'linking', 'formal')).toEqual([])
  })
})

describe('switchPool', () => {
  it('shows a formal phrase and asks for its informal partner', () => {
    expect(switchPool(phrases, 'to-informal').map((q) => [q.source?.id, q.phrase.id])).toEqual([
      ['f1', 'i1'],
      ['f3', 'i3'],
    ])
  })
  it('goes the other way and both ways', () => {
    expect(switchPool(phrases, 'to-formal').map((q) => [q.source?.id, q.phrase.id])).toEqual([
      ['i1', 'f1'],
      ['i3', 'f3'],
    ])
    expect(switchPool(phrases, 'both')).toHaveLength(4)
  })
})

describe('cardName', () => {
  it('is the display text', () => {
    expect(cardName(phrases[0])).toBe('Phrase f1/other.')
  })
})
