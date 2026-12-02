import { writeAnswer } from './answers'
import type { ExerciseProps } from './types'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { call } from '@/data/rpc'
import type { WriteExercise as WriteSet, WritePrompt } from '@/grammar/types'
import type { WriteAnswer } from '@/utils/grammar/progress'
import { Fragment, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

function writeAnswerOf(value: unknown): WriteAnswer | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return undefined
  const answer = value as Partial<WriteAnswer>
  return typeof answer.text === 'string' ? (answer as WriteAnswer) : undefined
}

/** Words of the corrected text that are not at the same place in the checked text are marked. */
function CorrectedText({ corrected, checked }: { corrected: string; checked: string }) {
  if (corrected.trim() === '') return <>{corrected}</>
  const words = corrected.trim().split(/\s+/)
  const original = checked.trim().split(/\s+/)
  return (
    <>
      {words.map((word, index) => {
        const text = index === 0 ? word : ` ${word}`
        if ((original[index] ?? '').toLowerCase() === word.toLowerCase()) return <Fragment key={index}>{text}</Fragment>
        return (
          <mark key={index} className="rounded bg-muted px-0.5 font-semibold text-foreground">
            {text}
          </mark>
        )
      })}
    </>
  )
}

export function WriteExercise({ exercise, topicTitle, state, onState }: ExerciseProps<WriteSet> & { topicTitle: string }) {
  const [pending, setPending] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [shown, setShown] = useState<Record<string, boolean>>({})
  const latest = useRef(state)
  latest.current = state

  const check = async (prompt: WritePrompt, answer: WriteAnswer) => {
    const text = answer.text
    if (text.trim() === '' || pending !== null) return
    setPending(prompt.id)
    setErrors((current) => {
      const next = { ...current }
      delete next[prompt.id]
      return next
    })
    try {
      const result = await call('grammar.check', { topicTitle, target: prompt.target, task: prompt.task, text })
      // The verdict is for the text that was sent; a later edit keeps it and shows the earlier-version note.
      const current = writeAnswerOf(latest.current?.answers[prompt.id])
      onState(
        writeAnswer(latest.current, prompt.id, {
          text: current?.text ?? text,
          result,
          checkedText: text,
          compared: current?.compared ?? answer.compared,
        }),
      )
    } catch (error) {
      setErrors((current) => ({ ...current, [prompt.id]: error instanceof Error ? error.message : String(error) }))
    } finally {
      setPending((current) => (current === prompt.id ? null : current))
    }
  }

  return (
    <ol className="flex flex-col gap-6">
      {exercise.prompts.map((prompt, index) => {
        const answer = writeAnswerOf(state?.answers[prompt.id]) ?? { text: '' }
        const result = answer.result
        const error = errors[prompt.id]
        return (
          <li key={prompt.id} className="flex gap-3">
            <span className="w-6 shrink-0 text-sm tabular-nums text-muted-foreground">{index + 1}.</span>
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <p lang="vi" className="text-sm text-foreground sm:text-base">
                {prompt.task}
              </p>
              <Textarea
                value={answer.text}
                onChange={(event) => onState(writeAnswer(state, prompt.id, { ...answer, text: event.target.value }))}
                maxLength={1000}
                rows={3}
                aria-label={`Your answer for prompt ${index + 1}`}
                className="resize-y"
              />
              <p className="text-right text-xs tabular-nums text-muted-foreground">{answer.text.length}/1000</p>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  disabled={answer.text.trim() === '' || pending !== null}
                  onClick={() => void check(prompt, answer)}
                >
                  {pending === prompt.id ? 'Checking…' : 'Check with AI'}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  aria-expanded={Boolean(shown[prompt.id])}
                  onClick={() => setShown((current) => ({ ...current, [prompt.id]: !current[prompt.id] }))}
                >
                  Show model answer
                </Button>
              </div>

              {error ? (
                <p role="alert" className="text-sm text-destructive">
                  {error}{' '}
                  <Link to="/settings/ai" className="underline underline-offset-2">
                    AI &amp; speech settings
                  </Link>
                </p>
              ) : null}

              {shown[prompt.id] ? (
                <div className="flex flex-col gap-2 rounded-lg border border-border bg-muted p-3">
                  <p className="text-sm text-foreground">{prompt.model}</p>
                  {!answer.compared ? (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="w-fit"
                      onClick={() => onState(writeAnswer(state, prompt.id, { ...answer, compared: true }))}
                    >
                      I compared it
                    </Button>
                  ) : null}
                </div>
              ) : null}

              {result ? (
                <div role="status" className="flex flex-col gap-1 rounded-lg border border-border p-3 text-sm">
                  <p className={result.correct ? 'font-medium text-green-700 dark:text-green-400' : 'font-medium text-destructive'}>
                    {result.correct ? '✓ Correct' : '✗ Needs a fix'}
                  </p>
                  <p className="text-muted-foreground">
                    {result.usesTarget ? `Uses ${prompt.target}` : `Does not use ${prompt.target} yet`}
                  </p>
                  {result.corrected.trim() !== (answer.checkedText ?? '').trim() ? (
                    <p className="text-foreground">
                      <span className="text-muted-foreground">Corrected: </span>
                      <CorrectedText corrected={result.corrected} checked={answer.checkedText ?? ''} />
                    </p>
                  ) : null}
                  <p lang="vi" className="text-muted-foreground">
                    {result.why}
                  </p>
                  {result.better ? (
                    <p className="text-foreground">
                      <span className="text-muted-foreground">More natural: </span>
                      {result.better}
                    </p>
                  ) : null}
                  {answer.checkedText !== undefined && answer.text !== answer.checkedText ? (
                    <p className="text-xs text-muted-foreground">(for an earlier version of your answer)</p>
                  ) : null}
                </div>
              ) : null}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
