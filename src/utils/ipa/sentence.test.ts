import { linkedGroups, sentenceIpa, wordByWordIpa } from './sentence'
import { describe, expect, it } from 'vitest'

const dict = {
  worked: ['wərkt'],
  with: ['wɪð'],
  india: ['ˈɪndiə'],
  each: ['itʃ'],
  other: ['ˈʌðər'],
  people: ['ˈpipəl'],
  i: ['aɪ'],
  the: ['ðə', 'ði'],
  water: ['ˈwɔtər'],
  is: ['ɪz'],
  cold: ['koʊld'],
  in: ['ɪn'],
  we: ['wi'],
  went: ['wɛnt'],
  to: ['tu'],
  "don't": ['doʊnt'],
  know: ['noʊ'],
}

describe('sentenceIpa', () => {
  it('drafts a sentence CMUdict fully knows as one run, with weak forms, flaps and punctuation', () => {
    expect(sentenceIpa('The water is cold.', dict)).toEqual([
      {
        kind: 'ipa',
        phonetic: 'ðə ˈwɔɾər ɪz koʊld.',
        words: [
          { text: 'The', ipa: 'ðə', note: 'The recording says “the” on its own; in this sentence it is the weak /ðə/.' },
          { text: 'water', ipa: 'ˈwɔɾər', note: null },
          { text: 'is', ipa: 'ɪz', note: null },
          { text: 'cold', ipa: 'koʊld', note: null },
        ],
      },
    ])
  })

  it('keeps a word CMUdict lacks as written, between the runs around it', () => {
    const segments = sentenceIpa('We went to Zorvath, the cold.', dict)
    expect(segments.map((segment) => (segment.kind === 'ipa' ? segment.phonetic : `[${segment.text}]`))).toEqual([
      'wi wɛnt tə',
      '[Zorvath,]',
      'ðə koʊld.',
    ])
  })

  it('keeps big numbers as written and reads apostrophes in contractions', () => {
    const segments = sentenceIpa('I don’t know 2024.', { ...dict, i: ['aɪ'] })
    expect(segments).toEqual([expect.objectContaining({ kind: 'ipa', phonetic: 'aɪ doʊnt noʊ' }), { kind: 'word', text: '2024.' }])
  })

  it('gives no segments for an empty sentence', () => {
    expect(sentenceIpa('  ', dict)).toEqual([])
  })
})

describe('wordByWordIpa', () => {
  it('gives every word of a paragraph, as written with its punctuation, its own IPA to show under it', () => {
    expect(wordByWordIpa('The water is cold. We went in.', dict).map(({ text, ipa }) => [text, ipa])).toEqual([
      ['The', 'ðə'],
      ['water', 'ˈwɔɾər'],
      ['is', 'ɪz'],
      ['cold.', 'koʊld'],
      ['We', 'wi'],
      ['went', 'wɛnt'],
      ['in.', 'ɪn'],
    ])
  })

  it('keeps a word CMUdict lacks, with no IPA under it', () => {
    expect(wordByWordIpa('We went to Zorvath.', dict).map(({ text, ipa }) => [text, ipa])).toEqual([
      ['We', 'wi'],
      ['went', 'wɛnt'],
      ['to', 'tə'],
      ['Zorvath.', null],
    ])
  })

  it('links a word to the next when the next starts with a vowel sound and no punctuation is between them', () => {
    const linked = (text: string) => wordByWordIpa(text, dict).map((word) => `${word.text}${word.linked ? '‿' : ''}`)
    expect(linked('We worked with people in India.')).toEqual(['We', 'worked', 'with', 'people‿', 'in‿', 'India.'])
    expect(linked('We went in each other.')).toEqual(['We', 'went‿', 'in‿', 'each‿', 'other.'])
  })

  it('does not link across punctuation, to a word CMUdict lacks, or from the last word', () => {
    const linked = (text: string) => wordByWordIpa(text, dict).map((word) => word.linked)
    expect(linked('We went in, I know.')).toEqual([false, true, false, false, false])
    expect(linked('We went Zorvath in')).toEqual([false, false, false, false])
  })

  it('notes a word whose IPA in the sentence differs from its recording', () => {
    expect(wordByWordIpa('The water', dict)[0].note).toMatch(/weak/)
  })
})

describe('linkedGroups', () => {
  it('keeps words said run together in one group, so a line never breaks between them', () => {
    const groups = linkedGroups(wordByWordIpa('We went in each other. I know.', dict))
    expect(groups.map((group) => group.map((word) => word.text).join(' '))).toEqual(['We', 'went in each other.', 'I', 'know.'])
  })
})
