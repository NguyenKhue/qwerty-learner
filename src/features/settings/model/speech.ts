import { DEFAULT_SENTENCE_RATE, SENTENCE_RATE_KEY, type SentenceRate } from '@/utils/grammar/speak'
import { atomWithStorage } from 'jotai/utils'

/** How fast lessons, grammar and dictation read sentences aloud; `speakSentence` reads the same stored value. */
export const sentenceRateAtom = atomWithStorage<SentenceRate>(SENTENCE_RATE_KEY, DEFAULT_SENTENCE_RATE)
