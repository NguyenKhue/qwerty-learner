import { useFormsPlayer } from '../../hooks/useFormsPlayer'
import { ModeFrame } from '@/components/ModePage'
import ScrollCenter from '@/components/ScrollCenter'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Keycap } from '@/components/ui/keycap'
import { type FormsAnswer, formsText, isBlankForms, isRightForm, isRightForms } from '@/features/verbs/lib/forms'
import { formsAudio } from '@/features/verbs/lib/sequencePlayer'
import type { IrregularVerb } from '@/resources/irregularVerbs'
import { reviewQuizAnswer } from '@/utils/db/card-progress'
import { type DrillSession, checkAnswer, createDrill, currentItem, isDrillDone, nextItem, revealAnswer } from '@/utils/drill/session'
import { cn } from '@/utils/ui'
import { type FormEvent, type KeyboardEvent, useCallback, useEffect, useRef, useState } from 'react'
import IconVolume from '~icons/tabler/volume'

export type FormsSession = DrillSession<IrregularVerb, FormsAnswer>

const DICT_ID = 'irregularVerbs'

type Props = {
  items: IrregularVerb[]
  onFinish: (session: FormsSession) => void
  onExit: () => void
  /** Called with a verb whose review could not be saved. */
  onSaveFailed: (base: string) => void
}

const inputClass =
  'h-12 w-full rounded-lg border bg-card px-4 text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

function FormInput({
  label,
  value,
  onChange,
  answered,
  right,
  inputRef,
  onKeyDown,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  answered: boolean
  right: boolean
  inputRef: React.RefObject<HTMLInputElement>
  onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void
}) {
  return (
    <label className="flex w-full flex-col gap-1.5 text-left text-sm text-muted-foreground">
      {label}
      <input
        ref={inputRef}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={onKeyDown}
        readOnly={answered}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="none"
        spellCheck={false}
        aria-invalid={answered && !right}
        className={cn(
          inputClass,
          !answered ? 'border-border' : right ? 'border-accent text-accent' : 'border-destructive text-destructive',
        )}
      />
    </label>
  )
}

export default function FormsRun({ items, onFinish, onExit, onSaveFailed }: Props) {
  const [session, setSession] = useState<FormsSession>(() => createDrill(items))
  // The guards read this ref (updated synchronously) so a fast double Enter cannot check twice
  const sessionRef = useRef(session)
  const update = useCallback((next: FormsSession) => {
    sessionRef.current = next
    setSession(next)
  }, [])

  const [past, setPast] = useState('')
  const [participle, setParticiple] = useState('')
  const pastRef = useRef<HTMLInputElement>(null)
  const participleRef = useRef<HTMLInputElement>(null)
  const { state: playerState, player } = useFormsPlayer()

  const checked = session.checked

  // Each checked verb plays its three forms once
  useEffect(() => {
    if (!checked) return
    player.play(checked.item.base, formsAudio(checked.item))
  }, [checked, player])

  // A new verb starts with empty inputs, ready to type
  useEffect(() => {
    setPast('')
    setParticiple('')
    pastRef.current?.focus()
  }, [session.index])

  const save = useCallback(
    (verb: IrregularVerb, correct: boolean) => {
      reviewQuizAnswer(DICT_ID, verb.base, correct).catch(() => onSaveFailed(verb.base))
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
      const answer = { past, participle }
      if (isBlankForms(answer)) {
        // Enter with a form still empty goes to the empty one instead of checking
        const empty = answer.past.trim() === '' ? pastRef : participleRef
        empty.current?.focus()
        return
      }
      const after = checkAnswer(current, answer, isRightForms)
      if (after === current || after.checked === null) return
      update(after)
      save(after.checked.item, after.checked.correct)
    },
    [onFinish, participle, past, save, update],
  )

  const onPastKeyDown = useCallback((event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter' || sessionRef.current.checked !== null) return
    event.preventDefault()
    participleRef.current?.focus()
  }, [])

  const onReveal = useCallback(() => {
    const current = sessionRef.current
    const after = revealAnswer(current)
    if (after === current || after.checked === null) return
    update(after)
    save(after.checked.item, false)
    participleRef.current?.focus()
  }, [save, update])

  const verb = currentItem(session)
  if (!verb) return null

  const answered = checked !== null
  const answer = checked?.answer ?? null
  const pastRight = answer !== null && isRightForm(answer.past, verb.past)
  const participleRight = answer !== null && isRightForm(answer.participle, verb.participle)
  const correctSoFar = session.results.filter((result) => result.correct).length
  const progress = session.items.length > 0 ? (session.index + 1) / session.items.length : 0
  const isLast = session.index + 1 === session.items.length
  const forms = [verb.base, formsText(verb.past), formsText(verb.participle)]
  const playing = playerState.playing === verb.base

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
          <div className="space-y-1">
            <p className="text-4xl font-semibold tracking-tight">{verb.base}</p>
            <p lang="vi" className="text-muted-foreground">
              {verb.meaning}
            </p>
          </div>

          <form className="flex w-full max-w-sm flex-col items-center gap-3" onSubmit={onSubmit}>
            <FormInput
              label="Past simple"
              value={past}
              onChange={setPast}
              answered={answered}
              right={pastRight}
              inputRef={pastRef}
              onKeyDown={onPastKeyDown}
            />
            <FormInput
              label="Past participle"
              value={participle}
              onChange={setParticiple}
              answered={answered}
              right={participleRight}
              inputRef={participleRef}
            />

            {checked === null ? (
              <div className="flex flex-wrap justify-center gap-2">
                <Button type="submit" className="h-11 px-6">
                  Check
                  <Keycap className="hidden text-foreground md:inline-flex">Enter</Keycap>
                </Button>
                <Button type="button" variant="ghost" className="h-11" onClick={onReveal}>
                  Show answer
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <p className={cn('text-sm font-medium', checked.correct ? 'text-accent' : 'text-destructive')}>
                  {checked.correct ? 'Correct' : 'The forms are'}
                </p>
                <div className="flex items-center gap-1">
                  <p className="flex flex-wrap items-baseline justify-center gap-x-2 text-2xl font-semibold">
                    {forms.map((form, i) => (
                      <span key={i} className={cn(playing && playerState.step === i && 'text-primary')}>
                        {i > 0 ? <span className="mr-2 text-muted-foreground">–</span> : null}
                        {form}
                      </span>
                    ))}
                  </p>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-11 w-11"
                    aria-label={`Play ${verb.base}, ${verb.past[0]}, ${verb.participle[0]}`}
                    onClick={() => player.play(verb.base, formsAudio(verb))}
                  >
                    <IconVolume className="h-5 w-5" aria-hidden />
                  </Button>
                </div>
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
          {checked === null
            ? 'Type the past simple and the past participle'
            : checked.correct
            ? 'Correct'
            : `Wrong. The forms are ${forms.join(', ')}`}
        </p>
      </ScrollCenter>
    </ModeFrame>
  )
}
