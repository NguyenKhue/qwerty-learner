import { IRREGULAR_VERBS, type IrregularVerb, type VerbGroupId, verbGroup } from '@/resources/irregularVerbs'

export type FormsAnswer = { past: string; participle: string }

export function isBlankForms(answer: FormsAnswer): boolean {
  return answer.past.trim() === '' || answer.participle.trim() === ''
}

/**
 * True when the typed form is one of `variants`, ignoring spaces and capitals. Several variants may be typed at once,
 * separated by slashes ("was/were"), as long as every one of them is right.
 */
export function isRightForm(typed: string, variants: string[]): boolean {
  const parts = typed
    .toLowerCase()
    .split('/')
    .map((part) => part.trim())
    .filter((part) => part !== '')
  return parts.length > 0 && parts.every((part) => variants.includes(part))
}

export function isRightForms(verb: IrregularVerb, answer: FormsAnswer): boolean {
  return isRightForm(answer.past, verb.past) && isRightForm(answer.participle, verb.participle)
}

export function formsText(variants: string[]): string {
  return variants.join('/')
}

export function verbsInGroup(group: VerbGroupId | 'all'): IrregularVerb[] {
  return group === 'all' ? IRREGULAR_VERBS : IRREGULAR_VERBS.filter((verb) => verbGroup(verb) === group)
}
