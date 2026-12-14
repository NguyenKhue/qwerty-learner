import { idDictionaryMap } from './dictionary'
import { IRREGULAR_VERBS } from './irregularVerbs'
import { irregularVerbEntries, irregularVerbExtras } from '@/features/verbs/lib/dict'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const read = (file: string): unknown => JSON.parse(readFileSync(file, 'utf8'))
const go = IRREGULAR_VERBS.find((v) => v.base === 'go')
if (!go) throw new Error('go is missing')

describe('Irregular Verbs set', () => {
  it('is declared with the number of verbs of its file', () => {
    const dict = idDictionaryMap.irregularVerbs
    expect(dict).toMatchObject({
      name: 'Irregular Verbs',
      category: 'Grammar',
      tags: ['Verbs'],
      url: '/dicts/irregular-verbs.json',
      extrasUrl: '/dicts/irregular-verbs.extras.json',
      language: 'en',
    })
    expect(dict.length).toBe(IRREGULAR_VERBS.length)
  })

  it('matches the resource, so the committed files never drift', () => {
    const ipa = read('public/data/cmudict-ipa.json') as Record<string, string[]>
    expect(read('public/dicts/irregular-verbs.json')).toEqual(irregularVerbEntries(IRREGULAR_VERBS, ipa))
    expect(read('public/dicts/irregular-verbs.extras.json')).toEqual(irregularVerbExtras(IRREGULAR_VERBS))
  })

  it('writes the forms and the group on the back of the card', () => {
    expect(irregularVerbExtras([go]).go.detail).toBe('go – went – gone\nA – B – C')
    const burn = IRREGULAR_VERBS.find((v) => v.base === 'burn')
    expect(burn && irregularVerbExtras([burn]).burn.detail).toBe('burn – burned/burnt – burned/burnt\nA – B – B')
  })

  it('gives the meaning and the American IPA, or no phonetics for a word CMUdict lacks', () => {
    expect(irregularVerbEntries([go], { go: ['ɡoʊ'] })).toEqual([{ name: 'go', trans: ['v. đi'], usphone: 'ɡoʊ', ukphone: 'ɡoʊ' }])
    expect(irregularVerbEntries([{ ...go, base: 'zork' }], {})[0]).toMatchObject({ usphone: '', ukphone: '' })
  })
})
