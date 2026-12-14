import { readAnswer, writeAnswer } from './answers'
import type { ExerciseProps } from './types'
import { Input } from '@/components/ui/input'
import { exerciseResults, itemKey } from '@/features/grammar/lib/check'
import type { Exercise } from '@/grammar/types'
import { cn } from '@/utils/ui'

type Sentence = Extract<Exercise, { kind: 'fix' | 'transform' }>

export function SentenceExercise({ exercise, state, onState }: ExerciseProps<Sentence>) {
  const checked = state?.checked ?? false
  const results = exerciseResults(exercise, state?.answers ?? {})
  // fix shows the wrong sentence, transform shows the sentence plus the word to add
  const items =
    exercise.kind === 'fix'
      ? exercise.items.map((item) => ({
          text: item.wrong,
          cue: undefined as string | undefined,
          answers: item.answers,
          explain: item.explain,
        }))
      : exercise.items.map((item) => ({
          text: item.text,
          cue: item.cue as string | undefined,
          answers: item.answers,
          explain: item.explain,
        }))

  return (
    <ol className="flex flex-col gap-4">
      {items.map((item, index) => {
        const right = checked && results[index]
        return (
          <li key={index} className="flex gap-3">
            <span className="w-6 shrink-0 text-sm tabular-nums text-muted-foreground">{index + 1}.</span>
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <p className="flex flex-wrap items-center gap-2 text-sm text-foreground sm:text-base">
                <span>{item.text}</span>
                {item.cue ? (
                  <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">→ {item.cue}</span>
                ) : null}
              </p>
              <Input
                value={readAnswer(state, itemKey(index), '')}
                onChange={(event) => onState(writeAnswer(state, itemKey(index), event.target.value))}
                aria-label={`Your sentence for item ${index + 1}`}
                aria-invalid={checked && !right}
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                className={cn(
                  checked &&
                    (right
                      ? 'border-green-700 text-green-700 dark:border-green-400 dark:text-green-400'
                      : 'border-destructive text-destructive'),
                )}
              />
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
