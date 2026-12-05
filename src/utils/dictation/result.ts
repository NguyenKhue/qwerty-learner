import { type DictationItem, toItems } from './items'
import { dictationText } from './normalize'
import type { DictationSentence, SavedDictationResult, SavedSentence } from './types'
import type { SentenceSummary } from '@/utils/sentences/session'

const MAX_MISSED = 50
const MAX_RETRY = 5000
const MAX_EN_LENGTH = 1000

const saved = (item: DictationItem): SavedSentence => ({ index: item.index, en: item.en })

/** A finish screen as the data server keeps it: sentences by position and English, not whole items. */
export function toSavedResult(summary: SentenceSummary<DictationItem>, retry: DictationItem[]): SavedDictationResult {
  return {
    completed: summary.completed,
    typed: summary.typed,
    wrong: summary.wrong,
    accuracy: summary.accuracy,
    wpm: summary.wpm,
    ms: summary.ms,
    missed: summary.missed.slice(0, MAX_MISSED).map((result) => ({ ...saved(result.item), wrong: result.wrong, peeked: result.peeked })),
    missedMore: summary.missedMore,
    retry: retry.slice(0, MAX_RETRY).map(saved),
  }
}

/**
 * The finish screen of a saved result, with the video's sentences as they are now: a sentence is found at its position
 * when its English is unchanged there, else wherever that English is now. A sentence to review that is gone keeps its
 * saved English; one to practise that is gone is dropped, as it has no clip to play.
 */
export function restoreResult(
  result: SavedDictationResult,
  sentences: DictationSentence[],
): { summary: SentenceSummary<DictationItem>; retry: DictationItem[] } {
  const items = new Map(toItems(sentences).map((item) => [item.index, item]))
  const find = ({ index, en }: SavedSentence): DictationItem | undefined => {
    const at = sentences[index]?.en === en ? index : sentences.findIndex((sentence) => sentence.en === en)
    return at < 0 ? undefined : items.get(at)
  }
  const missed = result.missed.map((miss) => ({
    item: find(miss) ?? { text: dictationText(miss.en) ?? miss.en, index: miss.index, start: 0, end: 0, en: miss.en },
    typed: 0,
    wrong: miss.wrong,
    peeked: miss.peeked,
    ms: 0,
  }))
  const retry = result.retry.map(find).filter((item): item is DictationItem => item !== undefined)
  const { completed, typed, wrong, accuracy, wpm, ms, missedMore } = result
  return { summary: { completed, typed, wrong, accuracy, wpm, ms, missed, missedMore }, retry }
}

const isCount = (value: unknown): value is number => typeof value === 'number' && Number.isInteger(value) && value >= 0
const isSentence = (value: unknown): value is SavedSentence => {
  const sentence = value as Record<string, unknown> | null
  return (
    typeof sentence === 'object' &&
    sentence !== null &&
    isCount(sentence.index) &&
    typeof sentence.en === 'string' &&
    sentence.en.length <= MAX_EN_LENGTH
  )
}

/** Whether a value sent to the data server has the shape of a saved result. */
export function isSavedResult(value: unknown): value is SavedDictationResult {
  const result = value as Record<string, unknown> | null
  if (typeof result !== 'object' || result === null) return false
  const counts = [result.completed, result.typed, result.wrong, result.ms, result.missedMore].every(isCount)
  const rates =
    typeof result.accuracy === 'number' &&
    result.accuracy >= 0 &&
    result.accuracy <= 1 &&
    typeof result.wpm === 'number' &&
    Number.isFinite(result.wpm) &&
    result.wpm >= 0
  const missed =
    Array.isArray(result.missed) &&
    result.missed.length <= MAX_MISSED &&
    result.missed.every(
      (miss) =>
        isSentence(miss) && isCount((miss as { wrong?: unknown }).wrong) && typeof (miss as { peeked?: unknown }).peeked === 'boolean',
    )
  const retry = Array.isArray(result.retry) && result.retry.length <= MAX_RETRY && result.retry.every(isSentence)
  return counts && rates && missed && retry
}
