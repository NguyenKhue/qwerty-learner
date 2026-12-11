import { Button, type ButtonProps } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { BackLink, Page } from '@/components/ui/page'
import { PageHeader } from '@/components/ui/page-header'
import { cn } from '@/utils/ui'
import type { ReactNode } from 'react'

/** Fills the shell's content area so a page can center itself and scroll inside it. */
export function ModeFrame({ children }: { children: ReactNode }) {
  return <div className="flex h-full min-h-0 w-full flex-col">{children}</div>
}

/** A caller's own padding is meant to hold at every breakpoint, but Card pads `p-4 sm:p-6`, and twMerge
 *  only cancels the unpadded half of that pair. Repeat the caller's padding at `sm` so `p-0` really is flush. */
function callerPadding(className: string) {
  const match = className.match(/(?:^|\s)((?:[a-z]+:)?p-[\w./[\]]+)/)
  return match ? cn(match[1], `sm:${match[1].replace(/^[a-z]+:/, '')}`) : ''
}

/** The card surface used by the study modes. A caller's `className` wins over the card's own padding. */
export function Panel({ className = '', children }: { className?: string; children: ReactNode }) {
  // `text-muted-foreground` still wins over the card's `text-card-foreground`; only padding is pinned here
  return <Card className={cn('text-card-foreground', callerPadding(className), className)}>{children}</Card>
}

/**
 * The start screen of a study mode: a narrow, top-aligned page under the mode's name.
 * `onBack` is for a screen one level below a mode; `backLabel` names where it goes ("IPA").
 */
export function ModePage({
  title,
  subtitle,
  onBack,
  backLabel = 'Back',
  actions,
  children,
}: {
  title: string
  subtitle?: ReactNode
  onBack?: () => void
  backLabel?: string
  actions?: ReactNode
  children: ReactNode
}) {
  return (
    <div className="flex min-h-0 w-full flex-1 flex-col overflow-y-auto">
      <Page width="narrow" className="gap-6">
        <PageHeader
          title={title}
          subtitle={subtitle}
          back={onBack ? <BackLink onClick={onBack}>{backLabel}</BackLink> : undefined}
          actions={actions}
        />
        {children}
      </Page>
    </div>
  )
}

/** The row of a setup card that starts the mode: large, full width, the one main action of the screen. */
export function StartButton({ children, className, ...props }: ButtonProps) {
  return (
    <Button size="lg" className={cn('w-full text-base', className)} {...props}>
      {children}
    </Button>
  )
}

/** A short status line (loading, failure) centered in the space left by the shell. */
export function PageMessage({ text, tone = 'muted' }: { text: string; tone?: 'muted' | 'error' }) {
  return <p className={`m-auto px-4 text-center ${tone === 'error' ? 'text-destructive' : 'text-muted-foreground'}`}>{text}</p>
}
