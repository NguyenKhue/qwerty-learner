import { arpabetToIpa, parseCmudictLine } from './arpabet'
import { describe, expect, it } from 'vitest'

const ipa = (phones: string) => arpabetToIpa(phones.split(' '))

describe('arpabetToIpa', () => {
  it('writes one-syllable words without a stress mark', () => {
    expect(ipa('TH AO1 T')).toBe('θɔt')
    expect(ipa('S T R AO1 NG')).toBe('strɔŋ')
    expect(ipa('N AY1 T')).toBe('naɪt')
  })

  it('puts the stress mark before the stressed syllable', () => {
    expect(ipa('AH0 B AW1 T')).toBe('əˈbaʊt')
    expect(ipa('K W EH1 S CH AH0 N')).toBe('ˈkwɛstʃən')
    expect(ipa('W AO1 T ER0')).toBe('ˈwɔtər')
  })

  it('keeps the longest legal onset with the stressed syllable', () => {
    expect(ipa('EH1 K S T R AH0')).toBe('ˈɛkstrə')
    expect(ipa('IH0 K S P L EY1 N')).toBe('ɪkˈspleɪn')
    expect(ipa('AH0 T R AE1 K T')).toBe('əˈtrækt')
  })

  it('marks secondary stress too', () => {
    expect(ipa('AH2 N D ER0 S T AE1 N D')).toBe('ˌʌndərˈstænd')
  })

  it('writes ʌ for stressed AH and ə for unstressed', () => {
    expect(ipa('K AH1 T')).toBe('kʌt')
    expect(ipa('K AH0 M P L IY1 T')).toBe('kəmˈplit')
  })

  it('maps every consonant of the chart', () => {
    expect(ipa('JH AH1 JH')).toBe('dʒʌdʒ')
    expect(ipa('M EH1 ZH ER0')).toBe('ˈmɛʒər')
    expect(ipa('DH EY1')).toBe('ðeɪ')
    expect(ipa('Y EH1 S')).toBe('jɛs')
    expect(ipa('HH OW1 M')).toBe('hoʊm')
    expect(ipa('G UH1 D')).toBe('ɡʊd')
  })
})

describe('parseCmudictLine', () => {
  it('reads a word and its phones', () => {
    expect(parseCmudictLine('thought TH AO1 T')).toEqual({ word: 'thought', phones: ['TH', 'AO1', 'T'] })
  })

  it('folds numbered variants into their word', () => {
    expect(parseCmudictLine('read(2) R IY1 D')).toEqual({ word: 'read', phones: ['R', 'IY1', 'D'] })
  })

  it('drops trailing comments and skips blank or comment lines', () => {
    expect(parseCmudictLine('dupont D UW1 P AA0 N T # place, french')).toEqual({
      word: 'dupont',
      phones: ['D', 'UW1', 'P', 'AA0', 'N', 'T'],
    })
    expect(parseCmudictLine('')).toBe(null)
    expect(parseCmudictLine(';;; comment')).toBe(null)
  })
})
