import type { BlockProps } from './index'
import { ExerciseActions } from '@/components/ExerciseActions'
import { IpaLine } from '@/components/LessonIpa'
import { SpeakLine } from '@/components/SpeakLine'
import { answerKey, readAnswer, writeAnswer } from '@/utils/lessons/answers'
import { checkChoices } from '@/utils/lessons/check'
import { cn } from '@/utils/ui'

export default function CategorizeBlock({ block, blockIndex, slide, state, onState }: BlockProps<'categorize'>) {
  const checked = state?.checked ?? false
  const chosen = block.items.map((_, index) => readAnswer<string | null>(state, answerKey(blockIndex, index), null))
  const answers = block.items.map((item) => item.answer)
  const results = checkChoices(chosen, answers)
  const rightCount = results.filter(Boolean).length

  // Without explicit groups every item sits in one unnamed group
  const groups = block.groups ?? [{ label: '', items: block.items.map((_, index) => index) }]

  return (
    <div className="flex flex-col gap-3">
      {groups.map((group) => (
        <section key={group.label} className="flex flex-col gap-2">
          {group.label ? (
            <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {group.label}
              <SpeakLine text={group.label} />
              <IpaLine text={group.label} />
            </h3>
          ) : null}
          <ul className="flex flex-col gap-3">
            {group.items.map((itemIndex) => {
              const item = block.items[itemIndex]
              if (!item) return null
              const correct = checked && results[itemIndex]
              const wrong = checked && !results[itemIndex]
              return (
                <li
                  key={itemIndex}
                  className={cn(
                    'rounded-lg border border-border px-3 py-2',
                    checked && (correct ? 'border-accent/60' : 'border-destructive/60'),
                  )}
                >
                  <p className={cn('text-sm text-foreground sm:text-base', wrong && 'text-destructive', correct && 'text-accent')}>
                    {item.text}
                    <SpeakLine text={item.text} />
                    <IpaLine text={item.text} />
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup" aria-label={item.text}>
                    {block.categories.map((category) => {
                      const isChosen = chosen[itemIndex] === category
                      return (
                        <label
                          key={category}
                          className={cn(
                            'inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-colors duration-fast',
                            isChosen
                              ? 'border-primary bg-primary/10 font-medium text-primary'
                              : 'border-border text-muted-foreground hover:bg-muted',
                            checked && category === item.answer && 'border-accent text-accent',
                            checked && isChosen && category !== item.answer && 'border-destructive text-destructive',
                          )}
                        >
                          <input
                            type="radio"
                            name={`categorize-${slide.id}-${blockIndex}-${itemIndex}`}
                            checked={isChosen}
                            onChange={() => onState(writeAnswer(state, answerKey(blockIndex, itemIndex), category))}
                            className="h-3.5 w-3.5 border-border text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          />
                          {category}
                        </label>
                      )
                    })}
                  </div>
                  {wrong ? <p className="mt-1 text-xs font-medium text-accent">Correct: {item.answer}</p> : null}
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
