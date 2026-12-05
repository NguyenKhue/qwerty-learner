import { sentenceIpa } from './ipa'
import { describe, expect, it } from 'vitest'

const dict = {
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
