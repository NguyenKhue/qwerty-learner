import { Card } from '@/components/ui/card'
import type { Word } from '@/core/typings'
import type { Segment } from '@/features/recall/lib/words'
import { meaningLines } from '@/features/recall/lib/words'

/** A meaning with the word itself blanked out, so the prompt never gives the answer away. */
function Masked({ segments }: { segments: Segment[] }) {
  return (
    <>
      {segments.map((segment, index) =>
        segment.match ? (
          <span key={index} className="inline-block min-w-[3.2em] -translate-y-[3px] border-b-2 border-muted-foreground/60">
            <span className="sr-only">blank</span>
          </span>
        ) : (
          <span key={index}>{segment.text}</span>
        ),
      )}
    </>
  )
}

/** The prompt: every meaning of the word, the first one large, each with its part of speech in a narrow column. */
export default function MeaningCard({ word, due }: { word: Word; due: boolean }) {
  const lines = meaningLines(word)
  return (
    <Card className="relative w-full px-6 py-5 sm:px-6 sm:py-5">
      {due && (
        <span className="absolute right-4 top-3.5 rounded-full bg-primary/[.12] px-2.5 py-0.5 text-xs font-medium text-primary">Due</span>
      )}
      <ul className="grid gap-2 pr-10">
        {lines.map((line, index) => (
          <li key={index} className="grid grid-cols-[34px_1fr] items-baseline gap-2">
            <span className="text-xs italic text-muted-foreground">{line.pos}</span>
            <span className={index === 0 ? 'text-[19px] font-semibold leading-snug' : 'text-muted-foreground'}>
              <Masked segments={line.segments} />
            </span>
          </li>
        ))}
      </ul>
    </Card>
  )
}
