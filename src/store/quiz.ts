import type { QuizDirection, QuizLength } from '@/utils/quiz/questions'
import { atomWithStorage } from 'jotai/utils'

/** Number of questions. Always pass the value through `sanitizeQuizLength` before using it. */
export const quizLengthAtom = atomWithStorage<QuizLength>('quizLength', 10)

export const quizDirectionAtom = atomWithStorage<QuizDirection>('quizDirection', 'word-to-meaning')

/** Ask only words that have a card (studied with flashcards, or missed in an earlier quiz). */
export const quizStudiedOnlyAtom = atomWithStorage<boolean>('quizStudiedOnly', false)
