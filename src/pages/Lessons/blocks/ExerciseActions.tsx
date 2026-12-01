import { checkedState } from './answers'
import { Button } from '@/components/ui/button'
import type { SlideState } from '@/utils/lessons/progress'

/** Check and Reset for one exercise block, with the score line once it is checked. */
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
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="sm" onClick={() => onState(checkedState(state))}>
        Check
      </Button>
      <Button size="sm" variant="outline" onClick={() => onState(null)}>
        Reset
      </Button>
      {checked ? (
        <p role="status" className="ml-1 text-sm tabular-nums text-muted-foreground">
          <span className="font-semibold text-foreground">{right}</span> / {total}
        </p>
      ) : null}
    </div>
  )
}
