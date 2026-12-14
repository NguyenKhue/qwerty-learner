import { aiLineToRead, conversationPace, modelLines, openAfterAnswer, phraseStem, usedPhrases } from './rolePlay'
import type { RolePlaySession, RolePlayTurn } from '@/core/contract/rolePlay'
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

describe('conversationPace', () => {
  it("adds up the measured learner lines, ignoring the AI's", () => {
    expect(
      conversationPace([
        { speaker: 'ai', text: 'Could you come in?' },
        {
          speaker: 'learner',
          text: 'I am afraid I can not.',
          fluency: { wordsPerMinute: 240, speechSeconds: 1.5, longPauses: 0, longestPauseSeconds: 0 },
        },
        {
          speaker: 'learner',
          text: 'I will handle it on Monday morning.',
          fluency: { wordsPerMinute: 168, speechSeconds: 2.5, longPauses: 1, longestPauseSeconds: 1.2 },
        },
      ]),
    ).toEqual({ wordsPerMinute: 195, speechSeconds: 4, longPauses: 1, longestPauseSeconds: 1.2 })
  })

  it('is null when no learner line was measured', () => {
    expect(conversationPace([{ speaker: 'learner', text: 'Hi', fluency: null }])).toBeNull()
  })
})

const ai = (text: string): RolePlayTurn => ({ speaker: 'ai', text })
const you = (text: string): RolePlayTurn => ({ speaker: 'learner', text })

describe('aiLineToRead', () => {
  it('reads a new AI line once', () => {
    expect(aiLineToRead([ai('Hi')], -1)).toEqual({ index: 0, lastRead: 0 })
    expect(aiLineToRead([ai('Hi')], 0)).toEqual({ index: null, lastRead: 0 })
    expect(aiLineToRead([ai('Hi'), you('No')], 0)).toEqual({ index: null, lastRead: 0 })
  })

  it('reads the next reply after an undo shortened the conversation', () => {
    // [AI, you, AI] was read up to 2; undo leaves [AI]: nothing to read, and the mark moves back
    const afterUndo = aiLineToRead([ai('Hi')], 2)
    expect(afterUndo).toEqual({ index: null, lastRead: 0 })
    // The new reply lands at index 2 again and is read
    expect(aiLineToRead([ai('Hi'), you('No'), ai('Sunday then?')], afterUndo.lastRead)).toEqual({ index: 2, lastRead: 2 })
  })

  it('moves the mark back when undo empties a conversation the learner started', () => {
    expect(aiLineToRead([], 1)).toEqual({ index: null, lastRead: -1 })
  })
})

describe('openAfterAnswer', () => {
  const session = (id: string) => ({ id } as RolePlaySession)

  it('takes the answer for the conversation still open', () => {
    const answer = session('s1')
    expect(openAfterAnswer(session('s1'), answer)).toBe(answer)
  })

  it('ignores an answer that arrives after the learner left or started another conversation', () => {
    expect(openAfterAnswer(null, session('s1'))).toBeNull()
    const other = session('s2')
    expect(openAfterAnswer(other, session('s1'))).toBe(other)
  })
})
