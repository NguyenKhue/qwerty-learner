import { cardName } from './pool'
import type { EmailPhrase, EmailSituation } from '@/resources/emailPhrases'

export type DictEntry = { name: string; trans: string[]; usphone: string; ukphone: string }

/** The Email Phrases set's cards: the phrase as shown, with its Vietnamese meaning. */
export function emailPhraseEntries(phrases: EmailPhrase[]): DictEntry[] {
  return phrases.map((phrase) => ({ name: cardName(phrase), trans: [phrase.vi], usphone: '', ukphone: '' }))
}

/** The back of each card: situation, function and register, then the partner phrase in the other register. */
export function emailPhraseExtras(phrases: EmailPhrase[], situations: EmailSituation[]): Record<string, { detail: string }> {
  const titles = new Map(situations.map((s) => [s.id, s.title]))
  const byId = new Map(phrases.map((p) => [p.id, p]))
  const extras: Record<string, { detail: string }> = {}
  for (const phrase of phrases) {
    const partner = phrase.pair ? byId.get(phrase.pair) : undefined
    const context = `${titles.get(phrase.situation) ?? phrase.situation} · ${phrase.function} · ${phrase.register}`
    extras[cardName(phrase)] = { detail: partner ? `${context}\n↔ ${cardName(partner)}` : context }
  }
  return extras
}
