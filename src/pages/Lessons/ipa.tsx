import IpaPhonetic, { type IpaWord } from '@/components/IpaPhonetic'
import SentenceIpa from '@/components/SentenceIpa'
import { useCmudictIpa } from '@/hooks/useCmudictIpa'
import { wordByWordIpa } from '@/utils/dictation/ipa'
import type { IpaDict } from '@/utils/lessons/ipa'
import { ipaWords, lineTokens, wordNote } from '@/utils/lessons/ipa'
import { cn } from '@/utils/ui'
import { type ReactNode, createContext, useContext, useMemo } from 'react'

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

/** The CMUdict draft of a line; the 3.5 MB pronunciation dictionary is fetched once, when the first such line shows. */
function DraftIpa({ text, className }: { text: string; className?: string }) {
  const { dict } = useCmudictIpa()
  return dict ? <SentenceIpa sentence={text} dict={dict} className={className} /> : null
}

/**
 * The American IPA of a line the lesson's IPA file cannot have, such as the AI's corrections and better answers, while
 * the IPA switch is on: the lesson's own IPA when the line happens to be one of its lines, else a CMUdict draft.
 */
export function DraftIpaLine({ text, className }: { text: string; className?: string }) {
  const { show, ipa } = useContext(LessonIpaContext)
  if (!show || text.trim() === '') return null
  if (ipa[text.trim()]) return <IpaLine text={text} className={className} />
  return <DraftIpa text={text} className={className} />
}

/** The words of a paragraph, each with its CMUdict IPA right under it; the words still wrap like a paragraph. */
function WordsWithIpa({ text, dict }: { text: string; dict: IpaDict }) {
  const words = useMemo(() => wordByWordIpa(text, dict), [text, dict])
  return (
    <>
      {words.map((word, index) => (
        <span key={index} className="mb-1.5 mr-[0.45em] inline-flex flex-col align-top">
          <span>{word.text}</span>
          <span className="text-[0.8em] font-normal leading-tight text-muted-foreground">
            {word.ipa ? (
              <IpaPhonetic phonetic={word.ipa} words={[{ text: word.word, ipa: word.ipa, note: word.note }]} />
            ) : (
              <span title="Not in the pronunciation dictionary">–</span>
            )}
          </span>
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
 * A paragraph no IPA file covers, such as the AI's better answer: as plain text, or, while the IPA switch is on, with a
 * CMUdict draft of the IPA under every word. `after` (a play button) follows the last word.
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
