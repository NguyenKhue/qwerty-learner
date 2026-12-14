import { diffPhrase, displayText, expansions, hintText, isRightPhrase, normalizeWords, parsePhrase } from './markup'
import { describe, expect, it } from 'vitest'

describe('parsePhrase', () => {
  it('reads words, blanks and alternatives', () => {
    expect(parsePhrase('Thanks for {your help|the update} ... (day)')).toEqual([
      { kind: 'word', text: 'Thanks' },
      { kind: 'word', text: 'for' },
      {
        kind: 'alt',
        options: [
          ['your', 'help'],
          ['the', 'update'],
        ],
      },
      { kind: 'blank', text: '...' },
      { kind: 'blank', text: '(day)' },
    ])
  })
  it('keeps an empty option and punctuation glued to a blank', () => {
    expect(parsePhrase('I {would like to|} suggest ...?')).toEqual([
      { kind: 'word', text: 'I' },
      { kind: 'alt', options: [['would', 'like', 'to'], []] },
      { kind: 'word', text: 'suggest' },
      { kind: 'blank', text: '...?' },
    ])
  })
  it('rejects unbalanced braces', () => {
    expect(() => parsePhrase('Thanks {for')).toThrow()
  })
})

describe('displayText', () => {
  it('writes alternatives with slashes and optional words in brackets', () => {
    expect(displayText('Thank you for your {help|time|assistance|support}.')).toBe('Thank you for your help/time/assistance/support.')
    expect(displayText('I {would like to|} suggest that ...')).toBe('I (would like to) suggest that ...')
  })
})

describe('normalizeWords', () => {
  it('ignores spaces, capitals and punctuation', () => {
    expect(normalizeWords('  Thanks for the update!! ')).toEqual(['thanks', 'for', 'the', 'update'])
  })
  it('straightens smart quotes and drops typed blanks', () => {
    expect(normalizeWords('I’m writing about ...')).toEqual(["i'm", 'writing', 'about'])
    expect(normalizeWords('Could we meet on (day)?')).toEqual(['could', 'we', 'meet', 'on'])
    expect(normalizeWords('See you … soon')).toEqual(['see', 'you', 'soon'])
  })
})

describe('expansions', () => {
  it('lists every choice of the alternatives, without blanks', () => {
    expect(expansions('Thank you for your {help|time}.')).toEqual([
      ['thank', 'you', 'for', 'your', 'help'],
      ['thank', 'you', 'for', 'your', 'time'],
    ])
    expect(expansions('{Firstly|secondly|finally}')).toHaveLength(3)
    expect(expansions('{a|b} {c|d} {e|f|g}')).toHaveLength(12)
    expect(expansions('Re ...')).toEqual([['re']])
  })
})

describe('isRightPhrase', () => {
  it('accepts any alternative, whatever the case', () => {
    expect(isRightPhrase('thank you for your TIME', 'Thank you for your {help|time}.')).toBe(true)
  })
  it('accepts a smart apostrophe and a typed blank', () => {
    expect(isRightPhrase('I’m writing about', "I'm writing about ...")).toBe(true)
    expect(isRightPhrase("I'm writing about ...", "I'm writing about ...")).toBe(true)
    expect(isRightPhrase('Could we meet on (day)?', 'Could we meet on (day)?')).toBe(true)
  })
  it('does not expand contractions', () => {
    expect(isRightPhrase('I am writing about', "I'm writing about ...")).toBe(false)
  })
  it('treats words in an empty-option group as optional', () => {
    expect(isRightPhrase('I suggest that', 'I {would like to|} suggest that ...')).toBe(true)
    expect(isRightPhrase('I would like to suggest that', 'I {would like to|} suggest that ...')).toBe(true)
  })
  it('rejects a blank answer and a wrong one', () => {
    expect(isRightPhrase('', 'Thanks.')).toBe(false)
    expect(isRightPhrase('Thanks a lot', 'Thanks.')).toBe(false)
  })
})

describe('diffPhrase', () => {
  it('marks a missing word', () => {
    expect(diffPhrase('thanks for update', 'Thanks for the update.')).toEqual({
      expected: [
        { text: 'thanks', matched: true },
        { text: 'for', matched: true },
        { text: 'the', matched: false },
        { text: 'update', matched: true },
      ],
      typed: [
        { text: 'thanks', matched: true },
        { text: 'for', matched: true },
        { text: 'update', matched: true },
      ],
    })
  })
  it('compares with the closest alternative and marks extra words', () => {
    const diff = diffPhrase('thank you for your kind time', 'Thank you for your {help|time}.')
    expect(diff.expected.map((w) => w.text)).toEqual(['thank', 'you', 'for', 'your', 'time'])
    expect(diff.expected.every((w) => w.matched)).toBe(true)
    expect(diff.typed.filter((w) => !w.matched).map((w) => w.text)).toEqual(['kind'])
  })
})

describe('hintText', () => {
  it('shows the first letter of each word, blanks as an ellipsis', () => {
    expect(hintText("I'm writing about ...")).toBe('I__ w______ a____ …')
    expect(hintText('Thank you for your {help|time}.')).toBe('T____ y__ f__ y___ h___')
  })
})
