import { call } from '@/data/rpc'
import { useLive } from '@/data/useLive'
import { finishedChapters } from '@/features/typing/lib/finishedChapters'

/** The chapters of a set with at least one finished run, kept up to date; undefined until read. */
export function useFinishedChapters(dictId: string): Set<number> | undefined {
  return useLive(async () => finishedChapters(await call('chapters.byDict', dictId)), ['chapterRecords'], [dictId])
}
