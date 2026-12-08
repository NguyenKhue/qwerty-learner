import type { DiffCell, HintCell } from '@/utils/recall/answer'
import { cn } from '@/utils/ui'
import type { CSSProperties } from 'react'

type Slot = { kind: 'given' | 'empty' | 'gap' | 'ok' | 'wrong' | 'missing'; char: string | null; typed?: string; extra?: string }

const fromHint = (cell: HintCell): Slot => ({ kind: cell.kind, char: cell.char })
const fromDiff = (cell: DiffCell): Slot => {
  if (cell.state === 'given' && cell.char === ' ') return { kind: 'gap', char: null, extra: cell.extra }
  return { kind: cell.state, char: cell.char, typed: cell.typed, extra: cell.extra }
}

const SLOT_STYLE: Record<Exclude<Slot['kind'], 'gap'>, string> = {
  given: 'border-primary/70 bg-card text-primary',
  empty: 'border-dashed border-border bg-transparent',
  ok: 'border-accent/[.55] bg-accent/10 text-foreground',
  wrong: 'border-destructive/70 bg-destructive/10 text-destructive',
  missing: 'border-dashed border-destructive/70 bg-transparent text-destructive',
}

const LABEL: Record<Slot['kind'], string> = {
  given: 'shown',
  empty: 'hidden',
  gap: 'space',
  ok: 'right',
  wrong: 'wrong',
  missing: 'missing',
}

/** Letters typed where the word has none: a thin red bar with the letters under it. */
function Extra({ letters }: { letters: string }) {
  return (
    <span className="relative -mx-0.5 w-0.5 self-stretch rounded-full bg-destructive" aria-label={`extra ${letters}`}>
      <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap text-[15px] font-medium text-destructive">
        {letters}
      </span>
    </span>
  )
}

/**
 * The word as a row of letter slots: the hint (first letter, empty slots) or the verdict (right, wrong, missing letters).
 * The slots shrink with the column so a long word stays on one line.
 */
export default function LetterSlots({ hint, diff }: { hint?: HintCell[]; diff?: { cells: DiffCell[]; leadingExtra: string } }) {
  const slots = hint ? hint.map(fromHint) : diff ? diff.cells.map(fromDiff) : []
  const leadingExtra = diff?.leadingExtra ?? ''
  return (
    <div
      className="stagger flex w-full justify-center gap-1.5 pb-6"
      style={{ containerType: 'inline-size' }}
      role="img"
      aria-label={slots.map((slot) => `${slot.char ?? '_'} ${LABEL[slot.kind]}`).join(', ')}
    >
      {leadingExtra && <Extra letters={leadingExtra} />}
      {slots.map((slot, index) => {
        const step = { '--i': index } as CSSProperties
        const extra = slot.extra ? <Extra letters={slot.extra} /> : null
        if (slot.kind === 'gap') {
          return (
            <span key={index} className="contents">
              <span className="w-3 shrink-0" style={step} />
              {extra}
            </span>
          )
        }
        return (
          <span key={index} className="contents">
            <span
              style={{ ...step, fontSize: 'clamp(16px, 6cqw, 28px)' }}
              className={cn(
                'relative grid aspect-[44/56] min-w-0 max-w-[44px] flex-1 place-items-center rounded-[10px] border-[1.5px] font-semibold',
                SLOT_STYLE[slot.kind],
              )}
            >
              {slot.char}
              {slot.typed && (
                <span className="absolute top-full mt-0.5 text-[15px] font-medium text-destructive line-through">{slot.typed}</span>
              )}
            </span>
            {extra}
          </span>
        )
      })}
    </div>
  )
}
