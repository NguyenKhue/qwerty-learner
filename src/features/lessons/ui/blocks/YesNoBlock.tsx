import type { BlockProps } from './index'
import { ExerciseActions } from '@/components/ExerciseActions'
import { IpaLine } from '@/components/LessonIpa'
import { SpeakLine } from '@/components/SpeakLine'
import { Button } from '@/components/ui/button'
import { answerKey, readAnswer, writeAnswer } from '@/utils/lessons/answers'
import { checkChoices } from '@/utils/lessons/check'
import { cn } from '@/utils/ui'

export default function YesNoBlock({ block, blockIndex, state, onState }: BlockProps<'yes-no'>) {
  const checked = state?.checked ?? false
  const chosen = block.items.map((_, index) => readAnswer<boolean | null>(state, answerKey(blockIndex, index), null))
  const answers = block.items.map((item) => item.answer)
  const results = checkChoices(chosen, answers)
  const rightCount = results.filter(Boolean).length

  return (
    <div className="flex flex-col gap-3">
      <ul className="flex flex-col gap-3">
        {block.items.map((item, index) => {
          const correct = checked && results[index]
          const wrong = checked && !results[index]
          return (
            <li key={index} className="flex flex-col gap-2">
              <p className={cn('text-sm text-foreground sm:text-base', wrong && 'text-destructive', correct && 'text-accent')}>
                {item.text}
                <SpeakLine text={item.text} />
                <IpaLine text={item.text} />
              </p>
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={item.text}>
                {[true, false].map((value) => {
                  const isChosen = chosen[index] === value
                  return (
                    <Button
                      key={String(value)}
                      size="sm"
                      variant={isChosen ? 'default' : 'outline'}
                      aria-pressed={isChosen}
                      onClick={() => onState(writeAnswer(state, answerKey(blockIndex, index), value))}
                      className={cn(
                        checked && isChosen && value !== item.answer && 'border-destructive bg-destructive/10 text-destructive',
                      )}
                    >
                      {value ? 'Yes' : 'No'}
                    </Button>
                  )
                })}
                {wrong ? <span className="text-xs font-medium text-accent">Answer: {item.answer ? 'Yes' : 'No'}</span> : null}
              </div>
            </li>
          )
        })}
      </ul>
      <ExerciseActions state={state} onState={onState} right={rightCount} total={block.items.length} />
    </div>
  )
}
