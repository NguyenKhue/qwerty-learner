import { IpaLine } from '../ipa'
import { SpeakLine } from '../speech'
import { ExerciseActions } from './ExerciseActions'
import { answerKey, readAnswer, writeAnswer } from './answers'
import type { BlockProps } from './index'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'

type QuestionAnswer = { text?: string; grade?: 'got-it' | 'not-yet' }

export default function QuestionsBlock({ block, blockIndex, slide, state, onState }: BlockProps<'questions'>) {
  const checked = state?.checked ?? false
  const saved = (index: number) => readAnswer<QuestionAnswer>(state, answerKey(blockIndex, index), {})
  const gotIt = block.items.filter((_, index) => saved(index).grade === 'got-it').length

  return (
    <div className="flex flex-col gap-3">
      <ol className="flex flex-col gap-4">
        {block.items.map((item, index) => {
          const answer = saved(index)
          const write = (next: QuestionAnswer) => onState(writeAnswer(state, answerKey(blockIndex, index), next))
          return (
            <li key={index} className="flex flex-col gap-2">
              <label htmlFor={`question-${slide.id}-${blockIndex}-${index}`} className="text-sm font-medium text-foreground sm:text-base">
                {item.text}
                <SpeakLine text={item.text} />
                <IpaLine text={item.text} />
              </label>
              <Textarea
                id={`question-${slide.id}-${blockIndex}-${index}`}
                value={answer.text ?? ''}
                onChange={(event) => write({ ...answer, text: event.target.value })}
                rows={2}
                spellCheck={false}
              />
              {checked ? (
                <div className="flex flex-col gap-2">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    <span className="font-medium text-foreground">Model answer: </span>
                    {item.answer}
                    <SpeakLine text={item.answer} />
                    <IpaLine text={item.answer} />
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    <Button
                      size="sm"
                      variant={answer.grade === 'got-it' ? 'default' : 'outline'}
                      aria-pressed={answer.grade === 'got-it'}
                      onClick={() => write({ ...answer, grade: 'got-it' })}
                    >
                      I got it
                    </Button>
                    <Button
                      size="sm"
                      variant={answer.grade === 'not-yet' ? 'secondary' : 'outline'}
                      aria-pressed={answer.grade === 'not-yet'}
                      onClick={() => write({ ...answer, grade: 'not-yet' })}
                    >
                      Not yet
                    </Button>
                  </div>
                </div>
              ) : null}
            </li>
          )
        })}
      </ol>
      <ExerciseActions state={state} onState={onState} right={gotIt} total={block.items.length} />
    </div>
  )
}
