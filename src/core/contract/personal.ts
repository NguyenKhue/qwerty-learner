import type { Word } from '@/core/typings'

export type PersonalSeedInput = {
  /** Id of the built-in dictionary being turned into the user's own set (e.g. `myVocab`) */
  builtInId: string
  /** Bare record id of the new editable set; the dictionary id becomes `custom:<customId>` */
  customId: string
  name: string
  description: string
  words: Word[]
}

export type PersonalSeedResult = { created: boolean; cards: number; typedWords: number; chapters: number; reviews: number; log: number }
