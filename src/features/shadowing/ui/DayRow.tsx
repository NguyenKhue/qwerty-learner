import type { ShadowingDay } from '../lib/plan'
import { YouTubeEmbed } from '@/components/YouTubeEmbed'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils/ui'
import { useId } from 'react'
import IconChevronDown from '~icons/tabler/chevron-down'
import IconCircle from '~icons/tabler/circle'
import IconCircleCheckFilled from '~icons/tabler/circle-check-filled'

export interface DayRowProps {
  day: ShadowingDay
  /** Counts from 1 */
  number: number
  done: boolean
  /** The first day not done in the whole plan */
  next: boolean
  open: boolean
  onOpenChange: () => void
  onToggleDone: () => void
}

/** One day of the plan: a row that opens to its video, its steps and the button that ticks it off. */
export function DayRow({ day, number, done, next, open, onOpenChange, onToggleDone }: DayRowProps) {
  const panelId = useId()
  const { video } = day
  return (
    <li>
      <button
        type="button"
        onClick={onOpenChange}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center gap-4 px-4 py-3 text-left transition-colors duration-fast hover:bg-muted/60 focus-visible:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-5"
      >
        {done ? (
          <IconCircleCheckFilled className="h-5 w-5 shrink-0 text-accent" aria-hidden />
        ) : (
          <IconCircle className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
        )}
        <span className="min-w-0 flex-1">
          <span className="block font-medium text-foreground">
            <span className="num">Day {number}</span> · {day.title}
            {done ? <span className="sr-only"> (done)</span> : null}
          </span>
          <span className="block truncate text-sm text-muted-foreground">{video.channel}</span>
        </span>
        {next ? <Badge variant="primary">Next</Badge> : null}
        <IconChevronDown
          className={cn('h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-base', open && 'rotate-180')}
          aria-hidden
        />
      </button>
      {open ? (
        <div id={panelId} className="flex flex-col gap-4 px-4 pb-5 pt-1 sm:px-5">
          <div className="flex flex-col gap-2">
            <YouTubeEmbed youtubeId={video.youtubeId} title={video.title} />
            <p className="text-sm text-muted-foreground">
              {video.title} · <span className="num">{video.length}</span>
            </p>
          </div>
          <ol className="flex list-decimal flex-col gap-1.5 pl-5 text-sm text-foreground marker:text-muted-foreground">
            {day.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <Button variant={done ? 'outline' : 'default'} onClick={onToggleDone} className="w-full sm:w-auto sm:self-start">
            {done ? 'Mark as not done' : 'Mark as done'}
          </Button>
        </div>
      ) : null}
    </li>
  )
}
