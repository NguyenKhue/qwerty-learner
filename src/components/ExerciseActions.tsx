import { Button } from '@/components/ui/button'
import { checkedState } from '@/utils/lessons/answers'
import type { SlideState } from '@/utils/lessons/progress'
import { cn } from '@/utils/ui'
import IconChecks from '~icons/tabler/checks'
import IconRefresh from '~icons/tabler/refresh'

/** Check and Reset for one exercise block, with the score once it is checked (green when every answer is right). */
export function ExerciseActions({
  state,
  onState,
  right,
  total,
}: {
  state: SlideState | undefined
  onState: (next: SlideState | null) => void
  right: number
  total: number
}) {
  const checked = state?.checked ?? false
  const perfect = checked && total > 0 && right === total
  return (
    <div className="flex flex-wrap items-center gap-2 border-t border-border pt-3">
      <Button size="sm" onClick={() => onState(checkedState(state))} className="h-9 rounded-full px-4">
        <IconChecks className="h-4 w-4" aria-hidden />
        Check
      </Button>
      <Button
        size="sm"
        variant="ghost"
        onClick={() => onState(null)}
        className="h-9 rounded-full px-3 text-muted-foreground hover:text-foreground"
      >
        <IconRefresh className="h-4 w-4" aria-hidden />
        Reset
      </Button>
      {checked ? (
        <p
          role="status"
          className={cn(
            'ml-auto rounded-full px-3 py-1 text-sm tabular-nums',
            perfect ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300' : 'bg-muted text-muted-foreground',
          )}
        >
          <span className="font-semibold text-foreground">{right}</span> / {total}
        </p>
      ) : null}
    </div>
  )
}
