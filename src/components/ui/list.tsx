import { cn } from '@/utils/ui'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import IconChevronRight from '~icons/tabler/chevron-right'

/** Rows divided by hairlines on one card: videos, phrases, words. Children are `ListRow`s (or plain `<li>`s). */
export function List({ className, children, label }: { className?: string; children: ReactNode; label?: string }) {
  return (
    <ul
      aria-label={label}
      className={cn('divide-y divide-border overflow-hidden rounded-xl border border-border bg-card shadow-1', className)}
    >
      {children}
    </ul>
  )
}

export interface ListRowProps {
  title: ReactNode
  /** One line of metadata under the title ("TED · 18 sentences") */
  meta?: ReactNode
  /** Status or count at the right edge ("3 of 18 sentences", a Badge) */
  trailing?: ReactNode
  /** Leading icon or thumbnail */
  leading?: ReactNode
  /** A route makes the row a link; `onClick` makes it a button; neither leaves it static */
  to?: string
  onClick?: () => void
  className?: string
}

const rowClass =
  'group flex w-full items-center gap-4 px-4 py-3 text-left transition-colors duration-fast hover:bg-muted/60 focus-visible:bg-muted/60 focus-visible:outline-none sm:px-5'

/** One row of a `List`: title and metadata on the left, status on the right, a chevron when it opens something. */
export function ListRow({ title, meta, trailing, leading, to, onClick, className }: ListRowProps) {
  const interactive = Boolean(to || onClick)
  const body = (
    <>
      {leading ? <span className="shrink-0">{leading}</span> : null}
      <span className="min-w-0 flex-1">
        <span className={cn('block truncate font-medium text-foreground', interactive && 'group-hover:text-primary')}>{title}</span>
        {meta ? <span className="block truncate text-sm text-muted-foreground">{meta}</span> : null}
      </span>
      {trailing ? <span className="num shrink-0 text-sm text-muted-foreground">{trailing}</span> : null}
      {interactive ? <IconChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden /> : null}
    </>
  )
  return (
    <li className={className}>
      {to ? (
        <Link to={to} onClick={onClick} className={rowClass}>
          {body}
        </Link>
      ) : onClick ? (
        <button type="button" onClick={onClick} className={rowClass}>
          {body}
        </button>
      ) : (
        <div className={cn(rowClass, 'hover:bg-transparent')}>{body}</div>
      )}
    </li>
  )
}
