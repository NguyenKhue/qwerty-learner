import LetterSlots from './LetterSlots'
import { WordPronunciationIcon } from '@/components/WordPronunciationIcon'
import type { Word } from '@/core/typings'
import { diffLetters } from '@/features/recall/lib/answer'
import type { RevealInfo } from '@/features/recall/lib/words'
import { revealInfo } from '@/features/recall/lib/words'
import IconCheck from '~icons/tabler/check'
import IconX from '~icons/tabler/x'

/** The first example, with the word picked out, and its translation. */
export function Example({ example }: { example: NonNullable<RevealInfo['example']> }) {
  return (
    <div className="w-full rounded-r-[10px] border-l-[3px] border-primary/50 bg-muted/60 px-[18px] py-3.5">
      <p className="m-0">
        {example.segments.map((segment, index) =>
          segment.match ? (
            <b key={index} className="font-semibold text-primary">
              {segment.text}
            </b>
          ) : (
            <span key={index}>{segment.text}</span>
          ),
        )}
      </p>
      {example.trans && <p className="m-0 mt-1 text-sm text-muted-foreground">{example.trans}</p>}
    </div>
  )
}

/**
 * The verdict: right or not, the word as letter slots (what went wrong on a miss), what was typed, the IPA and the sound.
 * `autoPlay` plays the word once per new value (null: silent).
 */
export default function Reveal({
  word,
  typed,
  correct,
  autoPlay,
}: {
  word: Word
  typed: string
  correct: boolean
  autoPlay: string | null
}) {
  const { ipa } = revealInfo(word)
  return (
    <div className="flex w-full flex-col items-center">
      <p
        role="status"
        className={`mb-[18px] flex items-center gap-2 text-[15px] font-semibold ${correct ? 'text-accent' : 'text-destructive'}`}
      >
        {correct ? <IconCheck className="h-5 w-5" aria-hidden /> : <IconX className="h-5 w-5" aria-hidden />}
        {correct ? 'Correct' : 'Not quite'}
      </p>
      <LetterSlots diff={diffLetters(typed, word.name)} />
      {!correct && (
        <p className="m-0 text-sm text-muted-foreground">
          You typed <s className="text-destructive">{typed}</s>
        </p>
      )}
      <div className="mt-3 flex items-center justify-center gap-2.5">
        {ipa && <span className="text-base text-muted-foreground">/{ipa}/</span>}
        <WordPronunciationIcon
          key={word.name}
          word={word}
          lang="en"
          autoPlay={autoPlay}
          className="grid h-[34px] w-[34px] place-items-center rounded-full bg-primary/[.14] text-primary"
          iconClassName="h-[18px] w-[18px]"
        />
      </div>
    </div>
  )
}
