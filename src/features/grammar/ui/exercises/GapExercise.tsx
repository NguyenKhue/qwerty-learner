import { readAnswer, writeAnswer } from './answers'
import type { ExerciseProps } from './types'
import { Input } from '@/components/ui/input'
import { exerciseResults, itemKey } from '@/features/grammar/lib/check'
import type { Exercise } from '@/grammar/types'
import { parseGapText } from '@/utils/lessons/check'
import { cn } from '@/utils/ui'
import { Fragment, type KeyboardEvent, useMemo, useRef } from 'react'

type Gap = Extract<Exercise, { kind: 'gap' }>

export function GapExercise({ exercise, state, onState }: ExerciseProps<Gap>) {
  const inputs = useRef<(HTMLInputElement | null)[]>([])
  const checked = state?.checked ?? false
  const results = exerciseResults(exercise, state?.answers ?? {})

  // Gaps are numbered across the whole set, so Enter can move to the next one
  const items = useMemo(() => {
    let offset = 0
    return exercise.items.map((item) => {
      const parts = parseGapText(item.text)
      const firstGap = offset
      offset += parts.filter((part) => part.kind === 'gap').length
      return { item, parts, firstGap }
    })
  }, [exercise.items])

  const nextGap = (index: number) => (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter') return
    event.preventDefault()
    inputs.current[index + 1]?.focus()
  }

  return (
    <ol className="flex flex-col gap-4">
      {items.map(({ item, parts, firstGap }, index) => (
        <li key={index} className="flex gap-3">
          <span className="w-6 shrink-0 text-sm tabular-nums text-muted-foreground">{index + 1}.</span>
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <p className="text-sm leading-relaxed text-foreground sm:text-base">
              {parts.map((part, partIndex) => {
                if (part.kind === 'text') return <Fragment key={partIndex}>{part.text}</Fragment>
                const gap = firstGap + part.index
                const right = checked && results[gap]
                return (
                  <Fragment key={partIndex}>
                    <Input
                      ref={(node) => {
                        inputs.current[gap] = node
                      }}
                      value={readAnswer(state, itemKey(index, part.index), '')}
                      onChange={(event) => onState(writeAnswer(state, itemKey(index, part.index), event.target.value))}
                      onKeyDown={nextGap(gap)}
                      aria-label={`Gap ${gap + 1}`}
                      aria-invalid={checked && !right}
                      autoComplete="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      className={cn(
                        'inline-block h-9 w-32 px-2 align-baseline sm:w-40',
                        checked &&
                          (right
                            ? 'border-green-700 text-green-700 dark:border-green-400 dark:text-green-400'
                            : 'border-destructive text-destructive'),
                      )}
                    />
                    {checked && !right ? <span className="ml-1 text-sm text-muted-foreground">→ {part.answers[0]}</span> : null}
                  </Fragment>
                )
              })}
              {item.cue ? <span className="ml-1 text-sm text-muted-foreground">{item.cue}</span> : null}
            </p>
            {checked && item.explain ? (
              <p lang="vi" className="text-xs text-muted-foreground">
                {item.explain}
              </p>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  )
}
