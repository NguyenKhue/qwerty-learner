import { displayText } from './markup'
import type { EmailPhrase } from '@/resources/emailPhrases'

export type RegisterChoice = 'both' | 'formal' | 'informal'
export type SwitchDirection = 'to-informal' | 'to-formal' | 'both'
/** `phrase` is what the learner types; `source` is the phrase shown in the Switch drill. */
export type PhraseQuestion = { phrase: EmailPhrase; source?: EmailPhrase }

/** Phrases to write from their meaning: one situation or all, one register or both (neutral ones only for both). */
export function writePool(phrases: EmailPhrase[], situation: string | 'all', register: RegisterChoice): PhraseQuestion[] {
  return phrases
    .filter((p) => situation === 'all' || p.situation === situation)
    .filter((p) => register === 'both' || p.register === register)
    .map((phrase) => ({ phrase }))
}

/** Paired phrases: show one register, ask for the other. */
export function switchPool(phrases: EmailPhrase[], direction: SwitchDirection): PhraseQuestion[] {
  const byId = new Map(phrases.map((p) => [p.id, p]))
  const from = (register: 'formal' | 'informal') =>
    phrases.flatMap((source) => {
      const partner = source.register === register && source.pair ? byId.get(source.pair) : undefined
      return partner ? [{ phrase: partner, source }] : []
    })
  if (direction === 'to-informal') return from('formal')
  if (direction === 'to-formal') return from('informal')
  return [...from('formal'), ...from('informal')]
}

/** The name of a phrase's card in the Email Phrases set. */
export function cardName(phrase: EmailPhrase): string {
  return displayText(phrase.text)
}
