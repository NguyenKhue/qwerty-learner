import { cn } from '@/utils/ui'
import type { ReactNode } from 'react'

export interface PageHeaderProps {
  title: ReactNode
  subtitle?: ReactNode
  /** Buttons or a menu; beside the title when there is room, under it otherwise */
  actions?: ReactNode
  /** A `BackLink` to the page one level up; sits above the title */
  back?: ReactNode
  className?: string
}

/** The page's only h1. Every route starts with it, so the title is in the same place everywhere. */
export function PageHeader({ title, subtitle, actions, back, className }: PageHeaderProps) {
  return (
    <header className={cn('flex flex-col gap-2', className)}>
      {back ? <div className="-ml-0.5 shrink-0">{back}</div> : null}
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        {/* The title keeps at least 20rem (or the full row on phones) so actions wrap below it instead of squeezing it */}
        <div className="min-w-[min(100%,20rem)] flex-1">
          <h1 className="text-title break-words text-foreground">{title}</h1>
          {subtitle ? <p className="mt-1 max-w-prose text-sm text-muted-foreground">{subtitle}</p> : null}
        </div>
        {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
      </div>
    </header>
  )
}
