import { topicLines } from './ipa'
import type { GrammarTopic } from '@/grammar/types'
import { checkIpaLines } from '@/utils/lessons/ipa'
import { describe, expect, it } from 'vitest'

const topic: GrammarTopic = {
  id: 'present-simple',
  summary: '',
  theory: [
    { heading: 'Cách dùng', text: '...', examples: [{ en: 'She works here.', vi: 'Cô ấy làm việc ở đây.' }] },
    { heading: 'Không có ví dụ', text: '...' },
  ],
  examples: [
    { en: 'I like tea.', vi: 'Tôi thích trà.' },
    { en: 'She works here.', vi: 'Cô ấy làm việc ở đây.' },
    { en: '  ', vi: '' },
  ],
  mistakes: [{ wrong: 'He go.', right: 'He goes.', why: '' }],
  exercises: [],
  references: [],
  ipa: {},
}

describe('topicLines', () => {
  it('lists theory examples then examples, once each, without blanks or mistakes', () => {
    expect(topicLines(topic)).toEqual(['She works here.', 'I like tea.'])
  })
})

describe('checkIpaLines', () => {
  const dict = { i: ['aɪ'], like: ['laɪk'], tea: ['ti'] }

  it('is empty when every line has a matching IPA line', () => {
    expect(checkIpaLines(['I like tea.'], { 'I like tea.': 'aɪ laɪk ti.' }, dict)).toEqual([])
  })

  it('reports missing, unused and mismatched lines', () => {
    expect(checkIpaLines(['I like tea.'], { 'Old line.': 'oʊld.' }, dict)).toEqual(['missing: "I like tea."', 'unused: "Old line."'])
    expect(checkIpaLines(['I like tea.'], { 'I like tea.': 'aɪ laɪk.' }, dict)).toEqual([
      'word count: "I like tea." has 3 words, its IPA 2',
    ])
  })
})
