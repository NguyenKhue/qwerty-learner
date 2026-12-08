import type { QuizLength } from '@/utils/quiz/questions'
import { atomWithStorage } from 'jotai/utils'

/** Number of words in a recall run. Always pass the value through `sanitizeQuizLength` before using it. */
export const recallLengthAtom = atomWithStorage<QuizLength>('recallLength', 10)
