import { attachExtras, sidecarUrlOf } from '@/core/detail/sidecar'
import type { CustomDictRecord } from '@/core/records'
import type { Dictionary } from '@/core/typings'
import { createCustomDict } from '@/utils/db/custom-dict'
import { fetchWordExtras } from '@/utils/detail/fetchExtras'
import { wordListFetcher } from '@/utils/wordListFetcher'

export async function duplicateDictionaryAsCustom(dict: Dictionary, name?: string): Promise<CustomDictRecord> {
  const words = await wordListFetcher(dict.url)
  // Built-in sets keep their long texts and example sentences in a sidecar file, so the copy has to merge it before being stored
  const sidecarUrl = sidecarUrlOf(dict)
  const extras = sidecarUrl ? await fetchWordExtras(sidecarUrl) : undefined
  const wordsWithDetails = attachExtras(words, extras)
  return createCustomDict({
    name: name?.trim() || `${dict.name} (copy)`,
    description: dict.description,
    words: wordsWithDetails
      .filter((w) => typeof w.name === 'string' && w.name.trim() !== '')
      .map((w) => ({ ...w, trans: Array.isArray(w.trans) ? w.trans.filter((t) => typeof t === 'string') : [] })),
  })
}
