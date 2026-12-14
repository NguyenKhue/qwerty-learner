import { checkLessonAnswer } from '../../api'
import type { BlockProps } from './index'
import { CorrectedText } from '@/components/CorrectedText'
import { ExerciseActions } from '@/components/ExerciseActions'
import { IpaLine } from '@/components/LessonIpa'
import { SpeakLine } from '@/components/SpeakLine'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import type { LessonAnswerResult } from '@/core/contract/lessonCheck'
import type { QuestionAnswer, QuestionGrade } from '@/features/lessons/lib/questions'
import { answerAfterCheck, gradeOf, isOlderCheck } from '@/features/lessons/lib/questions'
import { answerKey, readAnswer, writeAnswer } from '@/utils/lessons/answers'
import { cn } from '@/utils/ui'
import type { ReactNode } from 'react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import IconCheck from '~icons/tabler/check'
import IconLoader from '~icons/tabler/loader-2'
import IconRefresh from '~icons/tabler/refresh'
import IconSparkles from '~icons/tabler/sparkles'
import IconX from '~icons/tabler/x'

/** A small pill saying one part of the AI's verdict: green when it is good, amber when it needs work. */
function VerdictPill({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        ok
          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
          : 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300',
      )}
    >
      {ok ? <IconCheck className="h-3.5 w-3.5" aria-hidden /> : <IconX className="h-3.5 w-3.5" aria-hidden />}
      {children}
    </span>
  )
}

function AiVerdict({ answer, result }: { answer: QuestionAnswer; result: LessonAnswerResult }) {
  const checkedText = answer.ai?.checkedText ?? ''
  const good = gradeOf(result) === 'got-it'
  return (
    <div
      role="status"
      className={cn(
        'flex flex-col gap-2 rounded-xl border p-3 text-sm',
        good ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-amber-500/30 bg-amber-500/5',
      )}
    >
      <div className="flex flex-wrap items-center gap-1.5">
        <IconSparkles className="h-4 w-4 text-primary" aria-label="AI check" />
        <VerdictPill ok={result.correct}>{result.correct ? 'No mistakes' : 'Needs a fix'}</VerdictPill>
        <VerdictPill ok={result.answersTask}>{result.answersTask ? 'Fits the task' : "Doesn't fit the task"}</VerdictPill>
      </div>
      {result.corrected.trim() !== checkedText.trim() ? (
        <p className="text-foreground">
          <span className="text-muted-foreground">Corrected: </span>
          <CorrectedText corrected={result.corrected} checked={checkedText} />
          <SpeakLine text={result.corrected} />
        </p>
      ) : null}
      <p lang="vi" className="leading-relaxed text-muted-foreground">
        {result.why}
      </p>
      {result.better ? (
        <p className="text-foreground">
          <span className="text-muted-foreground">More natural: </span>
          {result.better}
          <SpeakLine text={result.better} />
        </p>
      ) : null}
      {isOlderCheck(answer) ? <p className="text-xs text-muted-foreground">(for an earlier version of your answer)</p> : null}
    </div>
  )
}

const GRADES: { grade: QuestionGrade; label: string; icon: typeof IconCheck; on: string }[] = [
  {
    grade: 'got-it',
    label: 'I got it',
    icon: IconCheck,
    on: 'bg-emerald-600 text-white shadow-1 dark:bg-emerald-500 dark:text-emerald-950',
  },
  { grade: 'not-yet', label: 'Not yet', icon: IconRefresh, on: 'bg-amber-500 text-amber-950 shadow-1' },
]

/** "I got it" / "Not yet" as one segmented switch; the AI check sets it, the learner can change it. */
function SelfGrade({ grade, byAi, onGrade }: { grade?: QuestionGrade; byAi: boolean; onGrade: (grade: QuestionGrade) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs text-muted-foreground">How did it go?</span>
      <div role="group" aria-label="How did it go?" className="inline-flex rounded-full border border-border bg-card p-0.5 shadow-1">
        {GRADES.map(({ grade: value, label, icon: Icon, on }) => (
          <button
            key={value}
            type="button"
            aria-pressed={grade === value}
            onClick={() => onGrade(value)}
            className={cn(
              'inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-sm font-medium transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              grade === value ? on : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <Icon className="h-4 w-4" aria-hidden />
            {label}
          </button>
        ))}
      </div>
      {byAi ? <span className="text-xs text-muted-foreground">set by the AI check</span> : null}
    </div>
  )
}

export default function QuestionsBlock({ block, blockIndex, lesson, slide, state, onState }: BlockProps<'questions'>) {
  const checked = state?.checked ?? false
  const saved = (index: number) => readAnswer<QuestionAnswer>(state, answerKey(blockIndex, index), {})
  const gotIt = block.items.filter((_, index) => saved(index).grade === 'got-it').length
  const [pending, setPending] = useState<number | null>(null)
  const [errors, setErrors] = useState<Record<number, string>>({})
  // The AI answers after a while: its verdict is written into the state as it is then, not as it was when asked
  const latest = useRef(state)
  latest.current = state

  const checkWithAi = async (index: number) => {
    const text = saved(index).text ?? ''
    if (text.trim() === '' || pending !== null) return
    const item = block.items[index]
    setPending(index)
    setErrors((current) => {
      const next = { ...current }
      delete next[index]
      return next
    })
    try {
      const result = await checkLessonAnswer({
        lessonTitle: lesson.title,
        instruction: slide.instruction ?? '',
        question: item.text,
        model: item.answer,
        text,
      })
      const key = answerKey(blockIndex, index)
      const current = readAnswer<QuestionAnswer>(latest.current, key, {})
      onState(writeAnswer(latest.current, key, answerAfterCheck(current, text, result)))
    } catch (error) {
      setErrors((current) => ({ ...current, [index]: error instanceof Error ? error.message : String(error) }))
    } finally {
      setPending(null)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <ol className="flex flex-col gap-6">
        {block.items.map((item, index) => {
          const answer = saved(index)
          const write = (next: QuestionAnswer) => onState(writeAnswer(state, answerKey(blockIndex, index), next))
          const blank = (answer.text ?? '').trim() === ''
          const result = answer.ai?.result
          return (
            <li key={index} className="flex flex-col gap-2.5">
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
                maxLength={1000}
                spellCheck={false}
              />
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={blank || pending !== null}
                  onClick={() => void checkWithAi(index)}
                  className="h-9 rounded-full border-primary/40 px-3.5 text-primary hover:bg-primary/10"
                >
                  {pending === index ? (
                    <IconLoader className="h-4 w-4 animate-spin" aria-hidden />
                  ) : (
                    <IconSparkles className="h-4 w-4" aria-hidden />
                  )}
                  {pending === index ? 'Checking…' : result ? 'Check again' : 'Check with AI'}
                </Button>
                {pending === index ? <span className="text-xs text-muted-foreground">This takes about 10–30 seconds.</span> : null}
              </div>
              {errors[index] ? (
                <p role="alert" className="text-sm text-destructive">
                  {errors[index]}{' '}
                  <Link to="/settings/ai" className="underline underline-offset-2">
                    AI &amp; speech settings
                  </Link>
                </p>
              ) : null}
              {result ? <AiVerdict answer={answer} result={result} /> : null}
              {checked ? (
                <div className="flex flex-col gap-3">
                  <div className="rounded-xl border border-border bg-muted/40 p-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Model answer</p>
                    <p className="mt-1 text-sm leading-relaxed text-foreground">
                      {item.answer}
                      <SpeakLine text={item.answer} />
                      <IpaLine text={item.answer} />
                    </p>
                  </div>
                  <SelfGrade
                    grade={answer.grade}
                    byAi={result !== undefined && answer.grade === gradeOf(result)}
                    onGrade={(grade) => write({ ...answer, grade })}
                  />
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
