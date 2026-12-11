import { Card } from '@/components/ui/card'
import { cn } from '@/utils/ui'
import type { CSSProperties, ReactNode } from 'react'
import IconCircleCheck from '~icons/tabler/circle-check'

/**
 * The finish screen of a practice round, the same in every mode:
 *
 *   <ResultSummary title="Quiz finished" score="8 / 10" />            (or stats={[…]})
 *   <ResultSection title="Missed words">…</ResultSection>             (or <NoMistakes />)
 *   <ResultActions>{primary button}{outline buttons}</ResultActions>
 *
 * Put them in `ResultPage`: a narrow column centred in the screen (a finish screen is a moment, not a page you
 * navigate to, so it is the one place that centres vertically), with the entrance sequence.
 */
export function ResultPage({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className="flex min-h-0 w-full flex-1 flex-col overflow-y-auto px-4 py-6 md:px-8">
      {/* `my-auto`, not `justify-center`: the top stays reachable when the content is taller than the screen */}
      <div className={cn('stagger mx-auto my-auto flex w-full max-w-2xl flex-col gap-6', className)}>{children}</div>
    </div>
  )
}

/** Place a child in the entrance sequence of `ResultPage` (`.stagger`). */
export function step(index: number): CSSProperties {
  return { '--i': index } as CSSProperties
}

export type ResultStat = { label: ReactNode; value: ReactNode }

/** One number with its label. */
export function Stat({ label, value, className }: ResultStat & { className?: string }) {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="num text-2xl font-semibold tracking-tight text-foreground">{value}</p>
    </div>
  )
}

/** Two to four `Stat`s in a row (two columns on phones). */
export function StatGrid({ stats, className }: { stats: ResultStat[]; className?: string }) {
  return (
    <div className={cn('grid grid-cols-2 gap-4', stats.length >= 3 && 'sm:grid-cols-4', className)}>
      {stats.map((stat, index) => (
        <Stat key={index} label={stat.label} value={stat.value} />
      ))}
    </div>
  )
}

export interface ResultSummaryProps {
  /** "Quiz finished" */
  title: ReactNode
  /** One big score ("8 / 10"); use `stats` for several numbers */
  score?: ReactNode
  stats?: ResultStat[]
  /** Anything under the numbers (a progress bar, a note) */
  children?: ReactNode
  style?: CSSProperties
}

/** The first card of a finish screen: what finished and how it went. */
export function ResultSummary({ title, score, stats, children, style }: ResultSummaryProps) {
  return (
    <Card className="flex w-full flex-col gap-4" style={style}>
      <p className="text-eyebrow">{title}</p>
      {score !== undefined ? <p className="num text-display text-foreground">{score}</p> : null}
      {stats ? <StatGrid stats={stats} /> : null}
      {children}
    </Card>
  )
}

/** A titled card of a finish screen: the words, verbs or sentences to review. */
export function ResultSection({
  title,
  actions,
  children,
  style,
  className,
}: {
  title: ReactNode
  actions?: ReactNode
  children: ReactNode
  style?: CSSProperties
  className?: string
}) {
  return (
    <Card className={cn('flex w-full flex-col gap-3', className)} style={style}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-heading text-foreground">{title}</h2>
        {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
      </div>
      {children}
    </Card>
  )
}

/** Shown in place of the review list when every answer was right. */
export function NoMistakes({ children = 'No mistakes. Well done!', style }: { children?: ReactNode; style?: CSSProperties }) {
  return (
    <p className="flex items-center justify-center gap-2 font-medium text-accent" style={style}>
      <IconCircleCheck className="h-5 w-5" aria-hidden />
      {children}
    </p>
  )
}

/** The buttons under a finish screen: the first is the main action (default variant), the rest outline. Large, wrapping, centred. */
export function ResultActions({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center [&>*]:w-full sm:[&>*]:w-auto" style={style}>
      {children}
    </div>
  )
}
