import { displayText } from './markup'
import type { EmailPhrase } from '@/resources/emailPhrases'
import { type DrillLength, buildRound } from '@/utils/drill/session'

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

/**
 * A Switch round: shuffled, then each pair asked once (in whichever direction comes first), then cut to `length`.
 * Asking both directions in one round would show one question's answer as the other's prompt.
 */
export function buildSwitchRound(questions: PhraseQuestion[], length: DrillLength, random: () => number = Math.random): PhraseQuestion[] {
  const seen = new Set<string>()
  const once = buildRound(questions, 'all', random).filter((question) => {
    const key = [question.phrase.id, question.source?.id ?? ''].sort().join('+')
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
  return length === 'all' ? once : once.slice(0, length)
}

/** The name of a phrase's card in the Email Phrases set. */
export function cardName(phrase: EmailPhrase): string {
  return displayText(phrase.text)
}
