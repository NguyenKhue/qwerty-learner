import { IPA_GROUPS, IPA_SOUNDS, exampleWord, parseExample } from './ipa'
import { describe, expect, it } from 'vitest'

const bySymbol = (symbol: string) => {
  const sound = IPA_SOUNDS.find((s) => s.symbol === symbol)
  if (!sound) throw new Error(symbol)
  return sound
}

describe('IPA_SOUNDS', () => {
  it('lists the 41 sounds of the chart in three groups', () => {
    expect(IPA_SOUNDS).toHaveLength(41)
    const count = (group: string) => IPA_SOUNDS.filter((s) => s.group === group).length
    expect([count('consonant'), count('vowel'), count('rare')]).toEqual([24, 15, 2])
    expect(IPA_GROUPS.map((g) => g.id)).toEqual(['consonant', 'vowel', 'rare'])
  })

  it('has one row per symbol', () => {
    expect(new Set(IPA_SOUNDS.map((s) => s.symbol)).size).toBe(IPA_SOUNDS.length)
  })

  it('links every sound to an mp3 on the vocabulary.com CDN', () => {
    for (const s of IPA_SOUNDS) expect(s.audio, s.symbol).toMatch(/^https:\/\/cdn\.vocabulary\.com\/media\/dictionary\/ipa\/.+\.mp3$/)
  })

  it('shares one recording between ʌ and ə, as the source does', () => {
    expect(bySymbol('ʌ').audio).toBe(bySymbol('ə').audio)
  })

  it('gives every sound a marked example and a tip', () => {
    for (const s of IPA_SOUNDS) {
      expect(s.examples.length, s.symbol).toBeGreaterThan(0)
      for (const e of s.examples)
        expect(
          parseExample(e).some((p) => p.mark),
          `${s.symbol} ${e}`,
        ).toBe(true)
      expect(s.tip.trim(), s.symbol).not.toBe('')
    }
  })

  it('flags the sounds Vietnamese speakers find hard', () => {
    for (const symbol of ['θ', 'ð', 'ʃ', 'ʒ', 'z', 'æ', 'ɪ']) expect(bySymbol(symbol).hard, symbol).toBe(true)
    expect(bySymbol('m').hard).toBe(false)
  })
})

describe('parseExample', () => {
  it('splits marked and plain letters', () => {
    expect(parseExample('li[p]')).toEqual([
      { text: 'li', mark: false },
      { text: 'p', mark: true },
    ])
    expect(parseExample('[c]li[ck]')).toEqual([
      { text: 'c', mark: true },
      { text: 'li', mark: false },
      { text: 'ck', mark: true },
    ])
  })

  it('keeps an unclosed bracket as plain text', () => {
    expect(parseExample('a[b')).toEqual([{ text: 'a[b', mark: false }])
  })
})

describe('exampleWord', () => {
  it('drops the marks', () => {
    expect(exampleWord('[c]li[ck]')).toBe('click')
  })
})
