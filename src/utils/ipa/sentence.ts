import { draftWords, startsWithVowel } from '@/utils/ipa/draft'
import { type IpaDict, wordNote } from '@/utils/lessons/ipa'

/** A word of a run, as the IPA popover takes it: its text, its IPA without punctuation, a note on its recording. */
export type RunWord = { text: string; ipa: string; note: string | null }

/**
 * A piece of a sentence's IPA line: a run of words CMUdict knows (`phonetic` is their IPA with the sentence's
 * punctuation, one space-separated chunk per word) or one word it does not know, kept as the sentence writes it.
 */
export type IpaSegment = { kind: 'ipa'; phonetic: string; words: RunWord[] } | { kind: 'word'; text: string }

/** The American IPA of a dictation sentence, drafted from CMUdict like the lessons' IPA, in segments to show in a row. */
export function sentenceIpa(sentence: string, dict: IpaDict): IpaSegment[] {
  const segments: IpaSegment[] = []
  for (const word of draftWords(sentence, dict)) {
    if (word.ipa === null) {
      segments.push({ kind: 'word', text: word.text + word.after })
      continue
    }
    const chunk = word.ipa + word.after
    const runWord = { text: word.text, ipa: word.ipa, note: wordNote(word.word, word.ipa) }
    const last = segments[segments.length - 1]
    if (last?.kind === 'ipa') {
      last.phonetic += ` ${chunk}`
      last.words.push(runWord)
    } else {
      segments.push({ kind: 'ipa', phonetic: chunk, words: [runWord] })
    }
  }
  return segments
}

/**
 * A word of a paragraph as written, with the punctuation after it (`text`) and without (`word`), and its IPA to show
 * under it; `ipa` is null when CMUdict lacks the word. `linked` marks a word said run together with the next one: no
 * punctuation between them and the next starts with a vowel sound (worked‿at, in‿India, each‿other).
 */
export type IpaUnderWord = { text: string; word: string; ipa: string | null; note: string | null; linked: boolean }

/** A paragraph's words, each with its American IPA drafted from CMUdict, to show the IPA under every word. */
export function wordByWordIpa(text: string, dict: IpaDict): IpaUnderWord[] {
  const words = draftWords(text, dict)
  return words.map((word, index) => {
    const next = words[index + 1]
    return {
      text: word.text + word.after,
      word: word.text,
      ipa: word.ipa,
      note: word.ipa === null ? null : wordNote(word.word, word.ipa),
      linked: word.ipa !== null && word.after === '' && next?.ipa != null && startsWithVowel(next.ipa),
    }
  })
}

/** The words in groups that are said run together: a group ends at a word not linked to the next one. */
export function linkedGroups(words: IpaUnderWord[]): IpaUnderWord[][] {
  const groups: IpaUnderWord[][] = []
  let group: IpaUnderWord[] = []
  for (const word of words) {
    group.push(word)
    if (!word.linked) {
      groups.push(group)
      group = []
    }
  }
  if (group.length > 0) groups.push(group)
  return groups
}
