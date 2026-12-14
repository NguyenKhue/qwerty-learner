import type { ICardProgress } from '@/core/records'
import { useLive } from '@/data/useLive'
import { getDictProgress } from '@/utils/db/card-progress'

/** The study card of every word of a set that has one, kept up to date as cards change; undefined until read. Read-only. */
export function useCardProgress(dictId: string): ICardProgress[] | undefined {
  return useLive(() => getDictProgress(dictId), [`cards:${dictId}`], [dictId])
}
