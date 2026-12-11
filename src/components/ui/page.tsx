import { cn } from '@/utils/ui'
import { type ReactNode, forwardRef } from 'react'
import { Link } from 'react-router-dom'
import IconChevronLeft from '~icons/tabler/chevron-left'

const WIDTHS = {
  /** Setup screens of a mode, forms, settings */
  narrow: 'max-w-2xl',
  /** Lists, reading, dashboards */
  default: 'max-w-4xl',
  /** Card grids, tables, editors */
  wide: 'max-w-6xl',
  /** Practice screens that lay themselves out */
  full: 'max-w-none',
} as const

export type PageWidth = keyof typeof WIDTHS

export interface PageProps {
  width?: PageWidth
  className?: string
  children: ReactNode
}

/**
 * The frame of every route: one max width, the side padding and the space between sections.
 * Always top-aligned, so the page title sits in the same place on every screen.
 */
export const Page = forwardRef<HTMLDivElement, PageProps>(function Page({ width = 'default', className, children }, ref) {
  return (
    <div ref={ref} className={cn('mx-auto flex w-full flex-col gap-8 px-4 py-6 md:px-8 md:py-8', WIDTHS[width], className)}>
      {children}
    </div>
  )
})

export interface SectionProps {
  title?: ReactNode
  description?: ReactNode
  /** Buttons or links beside the title */
  actions?: ReactNode
  /** Heading level; a section inside a section passes 3 */
  level?: 2 | 3
  id?: string
  className?: string
  children?: ReactNode
}

/** A titled group inside a page. Use it instead of pills, eyebrows or muted captions as group headings. */
export function Section({ title, description, actions, level = 2, id, className, children }: SectionProps) {
  const Heading = level === 2 ? 'h2' : 'h3'
  const headingId = id ? `${id}-title` : undefined
  return (
    <section id={id} aria-labelledby={headingId} className={cn('flex flex-col gap-4', className)}>
      {title || actions ? (
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
          {title ? (
            <div className="min-w-0">
              <Heading id={headingId} className="text-heading text-foreground">
                {title}
              </Heading>
              {description ? <p className="mt-0.5 text-sm text-muted-foreground">{description}</p> : null}
            </div>
          ) : (
            <span />
          )}
          {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
        </div>
      ) : null}
      {children}
    </section>
  )
}

export interface BackLinkProps {
  /** A route; omit it and pass `onClick` for a step back inside the same route */
  to?: string
  onClick?: () => void
  /** The name of the page it goes back to ("Lessons"), not the word "Back" */
  children: ReactNode
  className?: string
}

const backClass =
  'inline-flex min-h-[32px] items-center gap-1 rounded-md pr-2 text-sm font-medium text-muted-foreground transition-colors duration-fast hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

/** The way up one level. It sits above the page title on the left, on every page that has one. */
export function BackLink({ to, onClick, children, className }: BackLinkProps) {
  const content = (
    <>
      <IconChevronLeft className="h-4 w-4" aria-hidden />
      {children}
    </>
  )
  if (to) {
    return (
      <Link to={to} onClick={onClick} className={cn(backClass, className)}>
        {content}
      </Link>
    )
  }
  return (
    <button type="button" onClick={onClick} className={cn(backClass, className)}>
      {content}
    </button>
  )
}
