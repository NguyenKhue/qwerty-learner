import { checkAnswer, normalizeAnswer } from './answer'
import type { Word } from '@/core/typings'

/** answer: typing from memory · correct: the verdict of a right answer · retype: a miss, typed again RETYPE_TIMES times */
export type RecallPhase = 'answer' | 'correct' | 'retype'
export type RecallResult = { word: Word; correct: boolean; hinted: boolean; typed: string }
export type RecallSession = {
  words: Word[]
  index: number
  phase: RecallPhase
  input: string
  hinted: boolean
  retyped: number
  results: RecallResult[]
}

export const RETYPE_TIMES = 2

export function createRecallSession(words: Word[]): RecallSession {
  return { words, index: 0, phase: 'answer', input: '', hinted: false, retyped: 0, results: [] }
}

export function currentWord(s: RecallSession): Word | undefined {
  return s.words[s.index]
}

export function isComplete(s: RecallSession): boolean {
  return s.index >= s.words.length
}

const advance = (s: RecallSession): RecallSession => ({ ...s, index: s.index + 1, phase: 'answer', input: '', hinted: false, retyped: 0 })

/** The text field changed. During the retype a full right word counts one retype and clears the field. */
export function setInput(s: RecallSession, input: string): RecallSession {
  const word = currentWord(s)
  if (!word) return s
  if (s.phase !== 'retype' || normalizeAnswer(input) !== normalizeAnswer(word.name)) return { ...s, input }
  const retyped = s.retyped + 1
  return retyped >= RETYPE_TIMES ? advance(s) : { ...s, input: '', retyped }
}

export function takeHint(s: RecallSession): RecallSession {
  if (s.phase !== 'answer' || s.hinted || !currentWord(s)) return s
  return { ...s, hinted: true }
}

/** Checks the typed answer. Does nothing for an empty field or outside the answer phase. */
export function submit(s: RecallSession): RecallSession {
  const word = currentWord(s)
  if (!word || s.phase !== 'answer' || s.input.trim() === '') return s
  const correct = checkAnswer(s.input, word.name)
  const results = s.results.concat({ word, correct, hinted: s.hinted, typed: s.input })
  return correct ? { ...s, phase: 'correct', results } : { ...s, phase: 'retype', input: '', retyped: 0, results }
}

/** After a right answer, goes to the next word. */
export function next(s: RecallSession): RecallSession {
  return s.phase === 'correct' ? advance(s) : s
}

/** During the retype, goes to the next word without finishing it. */
export function skipRetype(s: RecallSession): RecallSession {
  return s.phase === 'retype' ? advance(s) : s
}

export function recallSummary(s: RecallSession): { total: number; correct: number; missed: RecallResult[] } {
  return {
    total: s.results.length,
    correct: s.results.filter((result) => result.correct).length,
    missed: s.results.filter((result) => !result.correct),
  }
}

/** The line under the score: it only says misses are back in the reviews when their grade was saved. */
export function resultNote(missed: number, unsavedMissed: number): string {
  if (missed === 0) return 'Every word recalled.'
  const saved = missed - unsavedMissed
  if (saved <= 0) return `You missed ${missed} ${missed === 1 ? 'word' : 'words'}.`
  if (saved < missed) return `${saved} of the ${missed} words you missed are back in your Flashcards reviews.`
  return missed === 1
    ? 'The word you missed is back in your Flashcards reviews.'
    : `The ${missed} words you missed are back in your Flashcards reviews.`
}
