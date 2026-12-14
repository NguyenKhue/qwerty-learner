import {
  RETYPE_TIMES,
  createRecallSession,
  currentWord,
  isComplete,
  next,
  recallSummary,
  resultNote,
  setInput,
  skipRetype,
  submit,
  takeHint,
} from './session'
import type { Word } from '@/core/typings'
import { describe, expect, it } from 'vitest'

const w = (name: string): Word => ({ name, trans: [`n. ${name}`], usphone: '', ukphone: '' })
const two = () => createRecallSession([w('cat'), w('dog')])

describe('recall session', () => {
  it('starts on the first word, waiting for an answer', () => {
    const s = two()
    expect(currentWord(s)?.name).toBe('cat')
    expect(s.phase).toBe('answer')
    expect(s.input).toBe('')
    expect(isComplete(s)).toBe(false)
  })

  it('a right answer goes to "correct"; next moves on with a clean input', () => {
    const answered = submit(setInput(two(), 'Cat'))
    expect(answered.phase).toBe('correct')
    expect(answered.results).toEqual([{ word: w('cat'), correct: true, hinted: false, typed: 'Cat' }])
    const moved = next(answered)
    expect(moved.index).toBe(1)
    expect(moved.phase).toBe('answer')
    expect(moved.input).toBe('')
    expect(moved.hinted).toBe(false)
  })

  it('a wrong answer goes to "retype"; two exact retypes move on by themselves', () => {
    const s = createRecallSession([w('dog'), w('cat')])
    const wrong = submit(setInput(s, 'dgo'))
    expect(wrong.phase).toBe('retype')
    expect(wrong.input).toBe('')
    expect(wrong.results[0]).toMatchObject({ correct: false, typed: 'dgo' })
    const once = setInput(wrong, 'dog')
    expect(once.retyped).toBe(1)
    expect(once.input).toBe('')
    expect(once.phase).toBe('retype')
    expect(RETYPE_TIMES).toBe(2)
    const twice = setInput(once, 'dog')
    expect(twice.index).toBe(1)
    expect(twice.phase).toBe('answer')
    expect(twice.retyped).toBe(0)
  })

  it('the retype accepts any case and keeps a partial or wrong input', () => {
    const wrong = submit(setInput(createRecallSession([w('dog')]), 'x'))
    const partial = setInput(wrong, 'DO')
    expect(partial.retyped).toBe(0)
    expect(partial.input).toBe('DO')
    expect(setInput(partial, 'DOG').retyped).toBe(1)
  })

  it('ignores an empty submit and any submit outside the answer phase', () => {
    const s = two()
    expect(submit(s)).toBe(s)
    expect(submit(setInput(s, '   '))).toEqual(setInput(s, '   '))
    const after = submit(setInput(s, 'cat'))
    expect(submit(after)).toBe(after)
    const wrong = submit(setInput(two(), 'x'))
    expect(submit(wrong)).toBe(wrong)
  })

  it('next only works after a right answer; skipRetype only during the retype', () => {
    const s = two()
    expect(next(s)).toBe(s)
    expect(skipRetype(s)).toBe(s)
    const wrong = submit(setInput(s, 'x'))
    expect(next(wrong)).toBe(wrong)
    expect(skipRetype(wrong).index).toBe(1)
  })

  it('a hint marks the answer as hinted and is recorded; it only works while answering', () => {
    const hinted = takeHint(two())
    expect(hinted.hinted).toBe(true)
    expect(takeHint(hinted)).toBe(hinted)
    const answered = submit(setInput(hinted, 'cat'))
    expect(answered.results[0].hinted).toBe(true)
    expect(takeHint(answered)).toBe(answered)
  })

  it('the last word completes the run', () => {
    let s = createRecallSession([w('cat')])
    s = next(submit(setInput(s, 'cat')))
    expect(isComplete(s)).toBe(true)
    expect(currentWord(s)).toBeUndefined()
    let t = createRecallSession([w('cat')])
    t = skipRetype(submit(setInput(t, 'x')))
    expect(isComplete(t)).toBe(true)
    expect(isComplete(createRecallSession([]))).toBe(true)
  })

  it('summary counts right answers and lists misses in order', () => {
    let s = createRecallSession([w('a1'), w('b1'), w('c1')])
    s = skipRetype(submit(setInput(s, 'x')))
    s = next(submit(setInput(s, 'b1')))
    s = skipRetype(submit(setInput(s, 'y')))
    const summary = recallSummary(s)
    expect(summary.total).toBe(3)
    expect(summary.correct).toBe(1)
    expect(summary.missed.map((r) => [r.word.name, r.typed])).toEqual([
      ['a1', 'x'],
      ['c1', 'y'],
    ])
  })
  it('the result note only claims the misses that were saved to the schedule', () => {
    expect(resultNote(0, 0)).toBe('Every word recalled.')
    expect(resultNote(1, 0)).toBe('The word you missed is back in your Flashcards reviews.')
    expect(resultNote(3, 0)).toBe('The 3 words you missed are back in your Flashcards reviews.')
    expect(resultNote(3, 1)).toBe('2 of the 3 words you missed are back in your Flashcards reviews.')
    expect(resultNote(3, 3)).toBe('You missed 3 words.')
    expect(resultNote(1, 1)).toBe('You missed 1 word.')
  })
})
