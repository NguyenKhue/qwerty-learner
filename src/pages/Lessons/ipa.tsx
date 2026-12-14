import IpaPhonetic, { type IpaWord } from '@/components/IpaPhonetic'
import { useCmudictIpa } from '@/hooks/useCmudictIpa'
import { type IpaUnderWord, linkedGroups, wordByWordIpa } from '@/utils/dictation/ipa'
import type { IpaDict } from '@/utils/lessons/ipa'
import { ipaWords, lineTokens, wordNote } from '@/utils/lessons/ipa'
import { cn } from '@/utils/ui'
import { Fragment, type ReactNode, createContext, useContext, useMemo } from 'react'

type LessonIpa = { show: boolean; ipa: Record<string, string> }

export const LessonIpaContext = createContext<LessonIpa>({ show: false, ipa: {} })

/** The source line's words beside their IPA, when they line up one to one (the lesson IPA test makes sure they do). */
function wordsOf(text: string, line: string): IpaWord[] | undefined {
  const english = lineTokens(text)
  const written = ipaWords(line)
  if (english.length !== written.length) return undefined
  return english.map((token, index) => ({ text: token.text, ipa: written[index], note: wordNote(token.word, written[index]) }))
}

/**
 * The American IPA of one source line, on its own line under it, while the lesson's IPA switch is on. Its sounds can
 * be tapped to hear them; `plain` gives text only, for places that are buttons themselves.
 */
export function IpaLine({ text, plain = false, className }: { text: string; plain?: boolean; className?: string }) {
  const { show, ipa } = useContext(LessonIpaContext)
  const line = ipa[text.trim()]
  const words = useMemo(() => (line ? wordsOf(text, line) : undefined), [text, line])
  if (!show || !line) return null
  const classes = cn('mt-0.5 block text-[0.85em] font-normal normal-case tracking-normal text-muted-foreground', className)
  if (plain) return <span className={classes}>/{line}/</span>
  return (
    <span className={classes}>
      /<IpaPhonetic phonetic={line} words={words} />/
    </span>
  )
}

/** The IPA lines of a text that may hold several lines, one per non-empty line. */
export function IpaLines({ text, className }: { text: string; className?: string }) {
  return (
    <>
      {text
        .split('\n')
        .filter((line) => line.trim() !== '')
        .map((line, index) => (
          <IpaLine key={index} text={line} className={className} />
        ))}
    </>
  )
}

/** One word over its IPA. */
function WordOverIpa({ word }: { word: IpaUnderWord }) {
  return (
    <span className="inline-flex flex-col">
      <span>{word.text}</span>
      <span className="text-[0.8em] font-normal leading-tight text-muted-foreground">
        {word.ipa ? (
          <IpaPhonetic phonetic={word.ipa} words={[{ text: word.word, ipa: word.ipa, note: word.note }]} />
        ) : (
          <span title="Not in the pronunciation dictionary">–</span>
        )}
      </span>
    </span>
  )
}

/** A small curve under the gap between two words, drawn: the ‿ character reads as an underscore at this size. */
function LinkArc() {
  return (
    <svg viewBox="0 0 16 6" className="inline-block h-[0.4em] w-[0.75em] overflow-visible align-baseline" aria-hidden>
      <path d="M1 1 Q8 7 15 1" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

/** The ‿ between two words said run together, under the gap of the words and of their IPA. */
function LinkMark() {
  return (
    <span aria-hidden title="Said run together" className="inline-flex flex-col items-center px-px text-primary">
      <span>
        <LinkArc />
      </span>
      <span className="text-[0.8em] leading-tight">
        <LinkArc />
      </span>
    </span>
  )
}

/**
 * The words of a paragraph, each with its CMUdict IPA right under it; the words still wrap like a paragraph, but words
 * said run together stay on one line, joined by a ‿.
 */
function WordsWithIpa({ text, dict }: { text: string; dict: IpaDict }) {
  const groups = useMemo(() => linkedGroups(wordByWordIpa(text, dict)), [text, dict])
  return (
    <>
      {groups.map((group, index) => (
        <span key={index} className="mb-1.5 mr-[0.45em] inline-flex align-top">
          {group.map((word, at) => (
            <Fragment key={at}>
              <WordOverIpa word={word} />
              {word.linked ? <LinkMark /> : null}
            </Fragment>
          ))}
        </span>
      ))}
    </>
  )
}

function DraftWordsWithIpa({ text, after }: { text: string; after?: ReactNode }) {
  const { dict } = useCmudictIpa()
  return (
    <>
      {dict ? <WordsWithIpa text={text} dict={dict} /> : text}
      {after}
    </>
  )
}

/**
 * A text no IPA file covers, such as the AI's corrections and better answer: as plain text, or, while the IPA switch is
 * on, with a CMUdict draft of the IPA under every word and a ‿ between words said run together. `after` (a play button)
 * follows the last word.
 */
export function IpaUnderWords({ text, after }: { text: string; after?: ReactNode }) {
  const { show } = useContext(LessonIpaContext)
  if (!show) {
    return (
      <>
        {text}
        {after}
      </>
    )
  }
  return <DraftWordsWithIpa text={text} after={after} />
}
