import { ModeFrame } from '@/components/ModePage'
import ScrollCenter from '@/components/ScrollCenter'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Keycap } from '@/components/ui/keycap'
import { type WordMark, diffPhrase, displayText, hintText, isRightPhrase } from '@/features/email/lib/markup'
import { type PhraseQuestion, cardName } from '@/features/email/lib/pool'
import { reviewQuizAnswer } from '@/utils/db/card-progress'
import { type DrillSession, checkAnswer, createDrill, currentItem, isDrillDone, nextItem, revealAnswer } from '@/utils/drill/session'
import { cn } from '@/utils/ui'
import { type FormEvent, type ReactNode, useCallback, useEffect, useRef, useState } from 'react'

export type PhraseSession = DrillSession<PhraseQuestion, string>

const DICT_ID = 'emailPhrases'

type Props = {
  items: PhraseQuestion[]
  /** What is asked, above the input. */
  renderPrompt: (question: PhraseQuestion) => ReactNode
  onFinish: (session: PhraseSession) => void
  onExit: () => void
  /** Called with a card whose review could not be saved. */
  onSaveFailed: (name: string) => void
}

const isRight = (question: PhraseQuestion, typed: string) => isRightPhrase(typed, question.phrase.text)

function Words({ marks, missClass }: { marks: WordMark[]; missClass: string }) {
  return (
    <span className="flex flex-wrap gap-x-1.5">
      {marks.map((mark, i) => (
        <span key={i} className={mark.matched ? undefined : missClass}>
          {mark.text}
        </span>
      ))}
    </span>
  )
}

export default function PhraseRun({ items, renderPrompt, onFinish, onExit, onSaveFailed }: Props) {
  const [session, setSession] = useState<PhraseSession>(() => createDrill(items))
  // The guards read this ref (updated synchronously) so a fast double Enter cannot check twice
  const sessionRef = useRef(session)
  const update = useCallback((next: PhraseSession) => {
    sessionRef.current = next
    setSession(next)
  }, [])

  const [value, setValue] = useState('')
  const [hint, setHint] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  // A new question starts with an empty input, ready to type
  useEffect(() => {
    setValue('')
    setHint(false)
    inputRef.current?.focus()
  }, [session.index])

  const save = useCallback(
    (question: PhraseQuestion, correct: boolean) => {
      const name = cardName(question.phrase)
      reviewQuizAnswer(DICT_ID, name, correct).catch(() => onSaveFailed(name))
    },
    [onSaveFailed],
  )

  const onSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      const current = sessionRef.current
      if (current.checked !== null) {
        const after = nextItem(current)
        if (after === current) return
        update(after)
        if (isDrillDone(after)) onFinish(after)
        return
      }
      if (value.trim() === '') return
      const after = checkAnswer(current, value, isRight)
      if (after === current || after.checked === null) return
      update(after)
      save(after.checked.item, after.checked.correct)
    },
    [onFinish, save, update, value],
  )

  const onReveal = useCallback(() => {
    const current = sessionRef.current
    const after = revealAnswer(current)
    if (after === current || after.checked === null) return
    update(after)
    save(after.checked.item, false)
    inputRef.current?.focus()
  }, [save, update])

  const question = currentItem(session)
  if (!question) return null

  const checked = session.checked
  const answered = checked !== null
  const correctSoFar = session.results.filter((result) => result.correct).length
  const progress = session.items.length > 0 ? (session.index + 1) / session.items.length : 0
  const isLast = session.index + 1 === session.items.length
  const shown = displayText(question.phrase.text)
  const diff = checked && !checked.correct && checked.answer ? diffPhrase(checked.answer, question.phrase.text) : null

  return (
    <ModeFrame>
      <ScrollCenter className="max-w-3xl gap-8">
        <div className="flex w-full flex-col gap-3">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span className="num">
              {session.index + 1} / {session.items.length} · {correctSoFar} correct
            </span>
            <Button size="sm" variant="outline" className="h-11" onClick={onExit}>
              Exit
            </Button>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full origin-left rounded-full bg-primary transition-transform duration-enter ease-out"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
        </div>

        <Card className="flex w-full flex-col items-center gap-6 rounded-2xl p-6 text-center shadow-2 sm:p-8">
          <div className="flex flex-col items-center gap-2">{renderPrompt(question)}</div>

          <form className="flex w-full max-w-xl flex-col items-center gap-3" onSubmit={onSubmit}>
            <input
              ref={inputRef}
              value={value}
              onChange={(event) => setValue(event.target.value)}
              readOnly={answered}
              autoFocus
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              aria-label="Type the phrase"
              aria-invalid={answered && !checked.correct}
              className={cn(
                'h-12 w-full rounded-lg border bg-card px-4 text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                !answered ? 'border-border' : checked.correct ? 'border-accent text-accent' : 'border-destructive text-destructive',
              )}
            />
            {hint && !answered ? (
              <p className="font-mono text-sm tracking-wide text-muted-foreground">{hintText(question.phrase.text)}</p>
            ) : null}

            {checked === null ? (
              <div className="flex flex-wrap justify-center gap-2">
                <Button type="submit" className="h-11 px-6">
                  Check
                  <Keycap className="hidden text-foreground md:inline-flex">Enter</Keycap>
                </Button>
                <Button type="button" variant="ghost" className="h-11" onClick={() => setHint(true)} disabled={hint}>
                  Hint
                </Button>
                <Button type="button" variant="ghost" className="h-11" onClick={onReveal}>
                  Show answer
                </Button>
              </div>
            ) : (
              <div className="flex w-full flex-col items-center gap-2">
                <p className={cn('text-sm font-medium', checked.correct ? 'text-accent' : 'text-destructive')}>
                  {checked.correct ? 'Correct' : 'It is'}
                </p>
                <p className="text-xl font-semibold">{shown}</p>
                {diff ? (
                  <dl className="grid w-full grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-left text-sm">
                    <dt className="text-muted-foreground">Expected</dt>
                    <dd>
                      <Words marks={diff.expected} missClass="font-medium text-destructive underline underline-offset-4" />
                    </dd>
                    <dt className="text-muted-foreground">You typed</dt>
                    <dd>
                      <Words marks={diff.typed} missClass="text-destructive line-through" />
                    </dd>
                  </dl>
                ) : null}
              </div>
            )}

            {answered && (
              <Button type="submit" className="h-12 px-6 text-base shadow-2">
                {isLast ? 'Finish' : 'Next'}
                <Keycap className="hidden text-foreground md:inline-flex">Enter</Keycap>
              </Button>
            )}
          </form>
        </Card>

        <p className="sr-only" aria-live="polite">
          {checked === null ? 'Type the phrase' : checked.correct ? 'Correct' : `Wrong. It is ${shown}`}
        </p>
      </ScrollCenter>
    </ModeFrame>
  )
}
