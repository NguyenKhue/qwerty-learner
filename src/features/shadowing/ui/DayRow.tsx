import type { ShadowingDay } from '../lib/plan'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/utils/ui'
import IconCircle from '~icons/tabler/circle'
import IconCircleCheckFilled from '~icons/tabler/circle-check-filled'

export interface DayRowProps {
  day: ShadowingDay
  /** Counts from 1 */
  number: number
  done: boolean
  /** The first day not done in the whole plan */
  next: boolean
  /** The day shown beside the list */
  selected: boolean
  onSelect: () => void
}

/** One day in the list of a week; choosing it shows its video and steps. */
export function DayRow({ day, number, done, next, selected, onSelect }: DayRowProps) {
  return (
    <li>
      <button
        type="button"
        onClick={onSelect}
        aria-current={selected ? 'true' : undefined}
        className={cn(
          'flex w-full items-center gap-3 px-4 py-3 text-left transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
          selected ? 'bg-primary/10' : 'hover:bg-muted/60',
        )}
      >
        {done ? (
          <IconCircleCheckFilled className="h-5 w-5 shrink-0 text-accent" aria-hidden />
        ) : (
          <IconCircle className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
        )}
        <span className="min-w-0 flex-1">
          <span className="block text-sm text-muted-foreground">
            <span className="num">Day {number}</span>
            {done ? <span className="sr-only"> (done)</span> : null}
          </span>
          <span className="block font-medium text-foreground">{day.title}</span>
        </span>
        {next ? <Badge variant="primary">Next</Badge> : null}
      </button>
    </li>
  )
}
