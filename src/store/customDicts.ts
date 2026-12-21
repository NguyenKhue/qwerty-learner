import { seededPersonalSetsAtom } from './personal'
import type { Dictionary } from '@/core/typings'
import { listAtom } from '@/data/meta'
import { dictionaries, idDictionaryMap } from '@/resources/dictionary'
import { isCustomDictId } from '@/utils/db/custom-dict'
import { atom } from 'jotai'

export const customDictionariesAtom = atom<Dictionary[]>([])
export const customDictionariesLoadedAtom = atom(false)

/** Ids of the sets the learner pinned to the top of their lists, in the order they were pinned. Kept in the data file. */
export const pinnedSetsAtom = listAtom('pinnedSets')

/** Pinned sets first, in the order they were pinned, then the others in their own order. Pins of deleted sets are ignored. */
export function pinnedFirst(dicts: Dictionary[], pinnedIds: string[]): Dictionary[] {
  if (pinnedIds.length === 0) return dicts
  const byId = new Map(dicts.map((dict) => [dict.id, dict]))
  const pinned = pinnedIds.map((id) => byId.get(id)).filter((dict): dict is Dictionary => dict !== undefined)
  const pinnedSet = new Set(pinned.map((dict) => dict.id))
  return pinned.concat(dicts.filter((dict) => !pinnedSet.has(dict.id)))
}

/** Pins a set (after the ones already pinned) or unpins it if it was pinned. */
export function togglePinned(pinnedIds: string[], id: string): string[] {
  return pinnedIds.indexOf(id) === -1 ? pinnedIds.concat(id) : pinnedIds.filter((pinned) => pinned !== id)
}

/** The learner's sets as every list shows them: pinned ones first. */
export const orderedCustomDictionariesAtom = atom<Dictionary[]>((get) => pinnedFirst(get(customDictionariesAtom), get(pinnedSetsAtom)))

// A built-in set that became the user's own set is listed once, as that custom set; it still resolves by id (see dictionaryByIdAtom)
export const allDictionariesAtom = atom<Dictionary[]>((get) => {
  const moved = get(seededPersonalSetsAtom)
  return get(orderedCustomDictionariesAtom).concat(dictionaries.filter((dict) => moved.indexOf(dict.id) === -1))
})

export const dictionaryByIdAtom = atom<Record<string, Dictionary>>((get) => {
  const byId: Record<string, Dictionary> = { ...idDictionaryMap }
  get(customDictionariesAtom).forEach((dict) => {
    byId[dict.id] = dict
  })
  return byId
})

/** Own-property lookup: an id such as 'constructor' must not resolve to a member of Object.prototype. */
export function lookupDictionary(byId: Record<string, Dictionary>, id: string): Dictionary | undefined {
  return Object.prototype.hasOwnProperty.call(byId, id) ? byId[id] : undefined
}

/** A custom dictionary id whose sets have not been read from IndexedDB yet: its info and words are not available. */
export function isCustomDictPending(id: string, customLoaded: boolean): boolean {
  return isCustomDictId(id) && !customLoaded
}

export type DictIdStatus = 'valid' | 'pending' | 'unknown'

/** A custom id is `pending` until the custom sets have been read from IndexedDB; ids that name no set (including Object.prototype members) are `unknown`. */
export function classifyDictId(id: string, customLoaded: boolean, byId: Record<string, Dictionary>): DictIdStatus {
  if (lookupDictionary(byId, id)) return 'valid'
  if (isCustomDictPending(id, customLoaded)) return 'pending'
  return 'unknown'
}

/**
 * Whether the persisted current-dictionary id should be reset to the default.
 * A custom id is kept until the custom sets have been loaded from IndexedDB, so a page reload does not lose the selection.
 */
export function shouldResetDictId(id: string, customLoaded: boolean, byId: Record<string, Dictionary>): boolean {
  return classifyDictId(id, customLoaded, byId) === 'unknown'
}
