import type { DiffCell, HintCell } from '@/features/recall/lib/answer'
import { cn } from '@/utils/ui'
import type { CSSProperties } from 'react'

type Slot = { kind: 'given' | 'empty' | 'gap' | 'ok' | 'wrong' | 'missing'; char: string | null; typed?: string; extra?: string }

const fromHint = (cell: HintCell): Slot => ({ kind: cell.kind, char: cell.char })
const fromDiff = (cell: DiffCell): Slot => {
  if (cell.state === 'given' && cell.char === ' ') return { kind: 'gap', char: null, extra: cell.extra }
  return { kind: cell.state, char: cell.char, typed: cell.typed, extra: cell.extra }
}

const SLOT_STYLE: Record<Slot['kind'], string> = {
  gap: '',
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

const GAP = 6 // px between two slots of a word

type SlotGroup = { slots: { slot: Slot; index: number }[]; extra: string }

/**
 * Splits the slots into words at the spaces, keeping each slot's position for the entrance stagger. Letters typed before
 * a word (before the first letter, or after a space) are that group's `extra`.
 */
export function slotGroups(source: HintCell[] | { cells: DiffCell[]; leadingExtra: string }): SlotGroup[] {
  const slots = Array.isArray(source) ? source.map(fromHint) : source.cells.map(fromDiff)
  const groups: SlotGroup[] = [{ slots: [], extra: Array.isArray(source) ? '' : source.leadingExtra }]
  slots.forEach((slot, index) => {
    if (slot.kind === 'gap') groups.push({ slots: [], extra: slot.extra ?? '' })
    else groups[groups.length - 1].slots.push({ slot, index })
  })
  return groups.filter((group) => group.slots.length > 0)
}

/**
 * The word as letter slots: the hint (first letter, empty slots) or the verdict (right, wrong, missing letters).
 * A word never breaks across lines; a phrase wraps between its words. Every slot has the size that lets the
 * longest word fill the column, up to 44 × 56 px.
 */
export default function LetterSlots({ hint, diff }: { hint?: HintCell[]; diff?: { cells: DiffCell[]; leadingExtra: string } }) {
  const source = hint ?? diff
  const groups = source ? slotGroups(source) : []
  const label = groups.map((group) => group.slots.map(({ slot }) => `${slot.char ?? '_'} ${LABEL[slot.kind]}`).join(', ')).join(', space, ')
  const longest = Math.max(1, ...groups.map((group) => group.slots.length))
  const width = `min(44px, calc((100cqw - ${(longest - 1) * GAP}px) / ${longest}))`
  const slotStyle: CSSProperties = { width, fontSize: `calc(${width} * 0.62)` }

  return (
    <div
      className="flex w-full flex-wrap items-start justify-center gap-x-4 gap-y-8 pb-6"
      style={{ containerType: 'inline-size' }}
      role="img"
      aria-label={label}
    >
      {groups.map((group, groupIndex) => (
        <div key={groupIndex} className="stagger flex shrink-0 items-start" style={{ gap: GAP }}>
          {group.extra && <Extra letters={group.extra} />}
          {group.slots.map(({ slot, index }) => (
            <span key={index} className="contents">
              <span
                style={{ ...slotStyle, '--i': index } as CSSProperties}
                className={cn(
                  'relative grid aspect-[44/56] shrink-0 place-items-center rounded-[10px] border-[1.5px] font-semibold leading-none',
                  SLOT_STYLE[slot.kind],
                )}
              >
                {slot.char}
                {slot.typed && (
                  <span className="absolute top-full mt-0.5 text-[15px] font-medium text-destructive line-through">{slot.typed}</span>
                )}
              </span>
              {slot.extra && <Extra letters={slot.extra} />}
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}
