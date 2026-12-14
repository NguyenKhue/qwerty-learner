import { formsText } from './forms'
import { type IrregularVerb, VERB_GROUPS, verbGroup } from '@/resources/irregularVerbs'
import type { IpaDict } from '@/utils/readIpa/session'

export type DictEntry = { name: string; trans: string[]; usphone: string; ukphone: string }

/** The Irregular Verbs set's words: the base form, its meaning, and its American IPA when CMUdict has it. */
export function irregularVerbEntries(verbs: IrregularVerb[], dict: IpaDict): DictEntry[] {
  return verbs.map((verb) => {
    const key = verb.base.toLowerCase()
    const ipa = (Object.hasOwn(dict, key) ? dict[key][0] : undefined) ?? ''
    return { name: verb.base, trans: [`v. ${verb.meaning}`], usphone: ipa, ukphone: ipa }
  })
}

/** The back of each card: the three forms, then the group's name. */
export function irregularVerbExtras(verbs: IrregularVerb[]): Record<string, { detail: string }> {
  const extras: Record<string, { detail: string }> = {}
  for (const verb of verbs) {
    const group = VERB_GROUPS.find((g) => g.id === verbGroup(verb))
    const forms = [verb.base, formsText(verb.past), formsText(verb.participle)].join(' – ')
    extras[verb.base] = { detail: `${forms}\n${group?.name ?? ''}` }
  }
  return extras
}
