import { Card } from '@/components/ui/card'
import { cn } from '@/utils/ui'
import type { ComponentType, ReactNode, SVGProps } from 'react'

export interface EmptyStateProps {
  /** A tabler or lucide icon component */
  icon?: ComponentType<SVGProps<SVGSVGElement>>
  title: ReactNode
  /** What to do to fill this place */
  description?: ReactNode
  /** One button or link that fixes it ("Start typing") */
  action?: ReactNode
  className?: string
}

/** What a page shows when it has nothing yet: what is missing, how to get it, one action. */
export function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <Card className={cn('flex flex-col items-center gap-3 px-6 py-10 text-center sm:py-12', className)}>
      {Icon ? (
        <span aria-hidden className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </span>
      ) : null}
      <div className="flex max-w-sm flex-col gap-1">
        <p className="text-heading text-foreground">{title}</p>
        {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
      </div>
      {action ? <div className="mt-2 flex flex-wrap justify-center gap-2">{action}</div> : null}
    </Card>
  )
}
