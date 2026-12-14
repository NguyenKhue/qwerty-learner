import { writeAnswer } from './answers'
import type { ExerciseProps } from './types'
import { itemKey } from '@/features/grammar/lib/check'
import type { Exercise } from '@/grammar/types'
import { speakSentence } from '@/utils/grammar/speak'
import { cn } from '@/utils/ui'
import { Fragment, useMemo } from 'react'
import IconVolume from '~icons/tabler/volume'

type Choose = Extract<Exercise, { kind: 'choose' }>

/** `___` in the prompt becomes a short blank line. */
function Prompt({ text }: { text: string }) {
  const parts = useMemo(() => text.split(/_{3,}/), [text])
  return (
    <>
      {parts.map((part, index) => (
        <Fragment key={index}>
          {index > 0 ? <span aria-hidden className="inline-block w-8 border-b border-muted-foreground align-baseline" /> : null}
          {part}
        </Fragment>
      ))}
    </>
  )
}

export function ChooseExercise({ exercise, state, onState }: ExerciseProps<Choose>) {
  const checked = state?.checked ?? false
  return (
    <ol className="flex flex-col gap-4">
      {exercise.items.map((item, index) => {
        const chosen = state?.answers[itemKey(index)]
        const selected = typeof chosen === 'number' ? chosen : undefined
        return (
          <li key={index} className="flex gap-3">
            <span className="w-6 shrink-0 text-sm tabular-nums text-muted-foreground">{index + 1}.</span>
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <div className="flex items-center gap-2">
                {item.say ? (
                  <button
                    type="button"
                    onClick={() => speakSentence(item.say ?? '', () => undefined)}
                    aria-label={`Play ${item.say}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    <IconVolume className="h-5 w-5" aria-hidden />
                  </button>
                ) : null}
                <p className="text-sm text-foreground sm:text-base">
                  <Prompt text={item.text} />
                </p>
              </div>
              <div role="group" aria-label={`Options for item ${index + 1}`} className="flex flex-col gap-2">
                {item.options.map((option, optionIndex) => {
                  const isChosen = selected === optionIndex
                  const isAnswer = optionIndex === item.answer
                  const showRight = checked && isAnswer
                  const showWrong = checked && isChosen && !isAnswer
                  return (
                    <button
                      key={optionIndex}
                      type="button"
                      aria-pressed={isChosen}
                      onClick={() => onState(writeAnswer(state, itemKey(index), optionIndex))}
                      className={cn(
                        'flex items-start gap-2 rounded-lg border border-border px-3 py-2 text-left text-sm transition-colors duration-fast',
                        !checked && 'hover:bg-muted',
                        isChosen && !checked && 'border-primary bg-muted',
                        showRight && 'border-green-700 text-green-700 dark:border-green-400 dark:text-green-400',
                        showWrong && 'border-destructive text-destructive',
                      )}
                    >
                      <span className="min-w-0 flex-1">{option}</span>
                      {showRight ? <span aria-hidden>✓</span> : null}
                      {showWrong ? <span aria-hidden>✗</span> : null}
                    </button>
                  )
                })}
              </div>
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
