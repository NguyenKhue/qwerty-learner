import type { RolePlaySession, RolePlayTurn } from '@/core/contract/rolePlay'
import type { Fluency } from '@/core/contract/speaking'

/** Lowercase, straight apostrophes, single spaces: the form phrases and learner lines are compared in. */
const normal = (text: string) => text.toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim()

/** The fixed words of a phrase-box phrase: what comes before its first ellipsis ("I’m afraid I can’t…" → "i'm afraid i can't"). */
export function phraseStem(phrase: string): string {
  return normal(phrase.split(/…|\.\.\./)[0])
}

/** Every way to say a stem whose words may hold alternatives: "i'll handle it/them" → "i'll handle it", "i'll handle them". */
function variants(stem: string): string[] {
  return stem
    .split(' ')
    .reduce<string[]>(
      (heads, word) => heads.flatMap((head) => word.split('/').map((option) => (head === '' ? option : `${head} ${option}`))),
      [''],
    )
}

/** The phrases (as written in the box) that one of the learner's lines uses, by their fixed words. */
export function usedPhrases(phrases: string[], learnerLines: string[]): Set<string> {
  const lines = learnerLines.map(normal)
  return new Set(
    phrases.filter((phrase) => {
      const stem = phraseStem(phrase)
      return stem !== '' && variants(stem).some((variant) => lines.some((line) => line.includes(variant)))
    }),
  )
}

/** A speaker name of one or two words at the start of a line: "Boss: …", "Student A: …". */
const NAMED = /^(\p{Lu}[\p{L}'’-]*(?: [\p{L}'’-]+)?):\s*(.+)$/u

/** The model conversation of the feedback as lines, each with its speaker's name ('' when the line has none). */
export function modelLines(better: string): { name: string; text: string }[] {
  return better
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '')
    .map((line) => {
      const named = NAMED.exec(line)
      return named ? { name: named[1], text: named[2].trim() } : { name: '', text: line }
    })
}

/** Words a speech recogniser heard: tokens with a letter or digit, its [BLANK_AUDIO]-style markers removed. */
const wordsIn = (text: string) =>
  text
    .replace(/\[[^\]]*\]|\([^)]*\)|\*[^*]*\*/g, ' ')
    .split(/\s+/)
    .filter((word) => /[\p{L}\p{N}]/u.test(word)).length

/** The pace of the learner's side over the measured lines (the server grades with the same numbers); null when none was measured. */
export function conversationPace(turns: RolePlayTurn[]): Fluency | null {
  const measured = turns.filter((turn): turn is RolePlayTurn & { fluency: Fluency } => turn.speaker === 'learner' && turn.fluency != null)
  const speechSeconds = measured.reduce((sum, turn) => sum + turn.fluency.speechSeconds, 0)
  if (measured.length === 0 || speechSeconds < 1) return null
  const words = measured.reduce((sum, turn) => sum + wordsIn(turn.text), 0)
  return {
    wordsPerMinute: Math.round((words / speechSeconds) * 60),
    speechSeconds: Math.round(speechSeconds * 10) / 10,
    longPauses: measured.reduce((sum, turn) => sum + turn.fluency.longPauses, 0),
    longestPauseSeconds: Math.max(...measured.map((turn) => turn.fluency.longestPauseSeconds)),
  }
}

/**
 * The AI line to read aloud now, given the index of the last line read: the newest line, once. An undo shortens the
 * conversation, so the mark moves back with it and the reply that takes the same place is read too.
 */
export function aiLineToRead(turns: RolePlayTurn[], lastRead: number): { index: number | null; lastRead: number } {
  const index = turns.length - 1
  if (index <= lastRead) return { index: null, lastRead: index }
  return turns[index].speaker === 'ai' ? { index, lastRead: index } : { index: null, lastRead }
}

/** The conversation to show once a call answers: an answer for one the learner already left is not shown again. */
export function openAfterAnswer(open: RolePlaySession | null, answer: RolePlaySession): RolePlaySession | null {
  return open?.id === answer.id ? answer : open
}
