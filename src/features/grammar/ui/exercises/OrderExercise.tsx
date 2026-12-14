import { readAnswer, writeAnswer } from './answers'
import type { ExerciseProps } from './types'
import { exerciseResults, itemKey, orderDisplay } from '@/features/grammar/lib/check'
import type { Exercise } from '@/grammar/types'
import { cn } from '@/utils/ui'

type Order = Extract<Exercise, { kind: 'order' }>

export function OrderExercise({ exercise, state, onState }: ExerciseProps<Order>) {
  const checked = state?.checked ?? false
  const results = exerciseResults(exercise, state?.answers ?? {})

  return (
    <ol className="flex flex-col gap-4">
      {exercise.items.map((item, index) => {
        const saved = readAnswer<unknown>(state, itemKey(index), [])
        const picked = Array.isArray(saved)
          ? saved.filter(
              (value): value is number => typeof value === 'number' && Number.isInteger(value) && value >= 0 && value < item.words.length,
            )
          : []
        const remaining = orderDisplay(item.words, `${exercise.id}:${index}`).filter((wordIndex) => !picked.includes(wordIndex))
        const right = checked && results[index]

        return (
          <li key={index} className="flex gap-3">
            <span className="w-6 shrink-0 text-sm tabular-nums text-muted-foreground">{index + 1}.</span>
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <div
                role="group"
                aria-label={`Answer for item ${index + 1}`}
                className={cn(
                  'min-h-10 flex flex-wrap items-center gap-2 rounded-lg border border-dashed border-border p-2',
                  checked && (right ? 'border-green-700 dark:border-green-400' : 'border-destructive'),
                )}
              >
                {picked.length === 0 ? <span className="text-sm text-muted-foreground">…</span> : null}
                {picked.map((wordIndex) => (
                  <button
                    key={wordIndex}
                    type="button"
                    onClick={() =>
                      onState(
                        writeAnswer(
                          state,
                          itemKey(index),
                          picked.filter((value) => value !== wordIndex),
                        ),
                      )
                    }
                    className="rounded-full border border-border bg-muted px-3 py-1 text-sm text-foreground transition-colors duration-fast hover:bg-muted/80"
                  >
                    {item.words[wordIndex]}
                  </button>
                ))}
              </div>
              <div role="group" aria-label={`Words for item ${index + 1}`} className="flex flex-wrap gap-2">
                {remaining.map((wordIndex) => (
                  <button
                    key={wordIndex}
                    type="button"
                    onClick={() => onState(writeAnswer(state, itemKey(index), [...picked, wordIndex]))}
                    className="rounded-full border border-border bg-card px-3 py-1 text-sm text-foreground transition-colors duration-fast hover:bg-muted"
                  >
                    {item.words[wordIndex]}
                  </button>
                ))}
              </div>
              {checked ? (
                <p className="flex flex-wrap items-center gap-2 text-sm">
                  <span className={right ? 'font-medium text-green-700 dark:text-green-400' : 'font-medium text-destructive'}>
                    {right ? '✓' : '✗'}
                  </span>
                  {!right ? <span className="text-muted-foreground">→ {item.answers[0]}</span> : null}
                </p>
              ) : null}
              {checked && item.explain ? (
                <p lang="vi" className="text-xs text-muted-foreground">
                  {item.explain}
                </p>
              ) : null}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
