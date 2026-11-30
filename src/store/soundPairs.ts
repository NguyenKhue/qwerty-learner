import type { PairHistory } from '@/utils/soundPairs/history'
import { atomWithStorage } from 'jotai/utils'

/** Recent answers per contrast, shown as accuracy on the Setup chips. */
export const soundPairsHistoryAtom = atomWithStorage<PairHistory>('soundPairsHistory', {})

/** Contrast ids chosen on Setup; `null` (never chosen) means all of them, `[]` means none. */
export const soundPairsContrastsAtom = atomWithStorage<string[] | null>('soundPairsContrasts', null)

/** Questions per round. */
export const soundPairsLengthAtom = atomWithStorage<number>('soundPairsLength', 10)
