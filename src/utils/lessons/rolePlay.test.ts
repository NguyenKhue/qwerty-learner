import { modelLines, phraseStem, usedPhrases } from './rolePlay'
import { describe, expect, it } from 'vitest'

describe('phraseStem', () => {
  it('keeps the words before the ellipsis, lowercased, with straight apostrophes', () => {
    expect(phraseStem('I’m afraid I can’t…')).toBe("i'm afraid i can't")
    expect(phraseStem('Could we... instead?')).toBe('could we')
    expect(phraseStem('Let’s schedule this for…')).toBe("let's schedule this for")
  })
})

describe('usedPhrases', () => {
  it('finds the phrases whose stem a learner line contains', () => {
    const phrases = ['I’m afraid I can’t…', 'Can this wait until…?', 'Could we… instead?']
    expect(usedPhrases(phrases, ["I'm afraid I can't come in."])).toEqual(new Set(['I’m afraid I can’t…']))
    expect(usedPhrases(phrases, ['Could we meet on Monday instead?', 'can this WAIT until tomorrow'])).toEqual(
      new Set(['Can this wait until…?', 'Could we… instead?']),
    )
    expect(usedPhrases(phrases, [])).toEqual(new Set())
  })

  it('treats a/b in a phrase as either word', () => {
    const phrases = ['I’ll handle it/them…']
    expect(usedPhrases(phrases, ["Don't worry, I'll handle them first thing."])).toEqual(new Set(phrases))
    expect(usedPhrases(phrases, ["I'll handle it on Monday."])).toEqual(new Set(phrases))
    expect(usedPhrases(phrases, ["I'll handle everything."])).toEqual(new Set())
  })
})

describe('modelLines', () => {
  it('splits the model conversation into named lines, skipping blank ones', () => {
    expect(modelLines('Boss: Could you come in?\nEmployee: I’m afraid I can’t.\n\n')).toEqual([
      { name: 'Boss', text: 'Could you come in?' },
      { name: 'Employee', text: 'I’m afraid I can’t.' },
    ])
  })

  it('keeps a line without a name', () => {
    expect(modelLines('Just a line: with a colon later')).toEqual([{ name: '', text: 'Just a line: with a colon later' }])
  })
})
