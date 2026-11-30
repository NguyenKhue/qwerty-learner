import {
  ED_SOUNDS,
  RULE_TIPS,
  SOUND_TIPS,
  edSound,
  isRightPast,
  isRightRegular,
  pastIpa,
  spellingRule,
  trickyRegularItems,
} from './regular'
import { REGULAR_VERBS } from '@/resources/regularVerbs'
import { describe, expect, it } from 'vitest'

describe('edSound', () => {
  it('is /ɪd/ after /t/ and /d/', () => {
    expect(edSound('ˈwɑnt')).toBe('ɪd')
    expect(edSound('nid')).toBe('ɪd')
  })
  it('is /t/ after the other voiceless sounds', () => {
    expect(edSound('wɑtʃ')).toBe('t')
    expect(edSound('læf')).toBe('t')
    expect(edSound('fɪks')).toBe('t')
    expect(edSound('stɑp')).toBe('t')
    expect(edSound('wɪʃ')).toBe('t')
  })
  it('is /d/ after voiced sounds', () => {
    expect(edSound('pleɪ')).toBe('d')
    expect(edSound('ˈoʊpən')).toBe('d')
    expect(edSound('ˈɔrdər')).toBe('d')
  })
})

describe('spellingRule', () => {
  it('names the rule the past form follows', () => {
    expect(spellingRule({ base: 'stop', past: 'stopped' })).toBe('double')
    expect(spellingRule({ base: 'carry', past: 'carried' })).toBe('y-ied')
    expect(spellingRule({ base: 'bake', past: 'baked' })).toBe('e-d')
    expect(spellingRule({ base: 'snow', past: 'snowed' })).toBe('ed')
    expect(spellingRule({ base: 'play', past: 'played' })).toBe('ed')
  })
  it('classifies every verb of the list', () => {
    for (const v of REGULAR_VERBS) expect(['ed', 'e-d', 'y-ied', 'double'], v.base).toContain(spellingRule(v))
  })
})

describe('isRightPast', () => {
  it('ignores spaces and capitals', () => {
    expect(isRightPast(' Stopped ', { base: 'stop', past: 'stopped' })).toBe(true)
  })
  it('accepts the British doubled l', () => {
    expect(isRightPast('travelled', { base: 'travel', past: 'traveled' })).toBe(true)
    expect(isRightPast('traveled', { base: 'travel', past: 'traveled' })).toBe(true)
  })
  it('rejects a wrong spelling', () => {
    expect(isRightPast('stoped', { base: 'stop', past: 'stopped' })).toBe(false)
    expect(isRightPast('', { base: 'stop', past: 'stopped' })).toBe(false)
  })
})

describe('isRightRegular', () => {
  const item = { verb: { base: 'want', past: 'wanted' }, ipa: 'ˈwɑnt', sound: 'ɪd' as const, rule: 'ed' as const }
  it('needs the spelling and the sound right', () => {
    expect(isRightRegular(item, { past: 'wanted', sound: 'ɪd' })).toBe(true)
    expect(isRightRegular(item, { past: 'wanted', sound: 'd' })).toBe(false)
    expect(isRightRegular(item, { past: 'wantted', sound: 'ɪd' })).toBe(false)
  })
  it('writes the past form IPA as the base IPA and its ending', () => {
    expect(pastIpa(item)).toBe('ˈwɑntɪd')
  })
})

describe('trickyRegularItems', () => {
  it('keeps changed spellings and /t/ or /ɪd/ endings, leaving out verbs CMUdict lacks', () => {
    const dict = { stop: ['stɑp'], play: ['pleɪ'], want: ['ˈwɑnt'], carry: ['ˈkɛri'] }
    const verbs = [
      { base: 'stop', past: 'stopped' },
      { base: 'play', past: 'played' },
      { base: 'want', past: 'wanted' },
      { base: 'carry', past: 'carried' },
      { base: 'zork', past: 'zorked' },
    ]
    expect(trickyRegularItems(verbs, dict).map((i) => [i.verb.base, i.sound, i.rule])).toEqual([
      ['stop', 't', 'double'],
      ['want', 'ɪd', 'ed'],
      ['carry', 'd', 'y-ied'],
    ])
  })
})

describe('tips', () => {
  it('has the three sounds in key order and a tip for every rule and sound', () => {
    expect(ED_SOUNDS).toEqual(['t', 'd', 'ɪd'])
    for (const rule of ['ed', 'e-d', 'y-ied', 'double'] as const) expect(RULE_TIPS[rule]).not.toBe('')
    for (const sound of ED_SOUNDS) expect(SOUND_TIPS[sound]).not.toBe('')
  })
})
