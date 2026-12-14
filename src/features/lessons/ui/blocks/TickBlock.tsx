import type { BlockProps } from './index'
import { ExerciseActions } from '@/components/ExerciseActions'
import { IpaLine } from '@/components/LessonIpa'
import { SpeakLine } from '@/components/SpeakLine'
import { answerKey, readAnswer, writeAnswer } from '@/utils/lessons/answers'
import { checkTick } from '@/utils/lessons/check'
import { cn } from '@/utils/ui'

export default function TickBlock({ block, blockIndex, slide, state, onState }: BlockProps<'tick'>) {
  const checked = state?.checked ?? false
  const selected = block.items.map((_, index) => readAnswer(state, answerKey(blockIndex, index), false))
  const results = checkTick(selected, block.items)
  const rightCount = results.filter(Boolean).length

  // Without groups every item sits in one unnamed group; with them each group is a question over its options
  const groups = block.groups ?? [{ label: '', items: block.items.map((_, index) => index) }]

  return (
    <div className="flex flex-col gap-3">
      {groups.map((group, groupIndex) => (
        <section key={groupIndex} className="flex flex-col gap-1.5">
          {group.label ? (
            <p className="text-sm font-medium text-foreground sm:text-base">
              {group.label}
              <SpeakLine text={group.label} />
              <IpaLine text={group.label} />
            </p>
          ) : null}
          <ul className={cn('flex flex-col gap-2', group.label && 'pl-4')}>
            {group.items.map((index) => {
              const item = block.items[index]
              if (!item) return null
              const correct = checked && results[index]
              const wrong = checked && !results[index]
              const missed = checked && item.correct && !selected[index]
              return (
                <li
                  key={index}
                  className={cn(
                    'flex items-start gap-3 rounded-lg border border-transparent px-2 py-1.5',
                    missed && 'border-accent/60 bg-accent/5',
                  )}
                >
                  <input
                    id={`tick-${slide.id}-${blockIndex}-${index}`}
                    type="checkbox"
                    checked={selected[index]}
                    onChange={(event) => onState(writeAnswer(state, answerKey(blockIndex, index), event.target.checked))}
                    className="mt-1 h-4 w-4 shrink-0 rounded border-border text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  />
                  <label
                    htmlFor={`tick-${slide.id}-${blockIndex}-${index}`}
                    className={cn('text-sm text-foreground sm:text-base', wrong && 'text-destructive', correct && 'text-accent')}
                  >
                    {item.text}
                    <SpeakLine text={item.text} />
                    <IpaLine text={item.text} />
                  </label>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
      <ExerciseActions state={state} onState={onState} right={rightCount} total={block.items.length} />
    </div>
  )
}
