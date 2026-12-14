import { ModeFrame } from '@/components/ModePage'
import ScrollCenter from '@/components/ScrollCenter'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Keycap } from '@/components/ui/keycap'
import {
  ED_SOUNDS,
  type EdSound,
  RULE_TIPS,
  type RegularAnswer,
  type RegularItem,
  SOUND_TIPS,
  isRightPast,
  isRightRegular,
  pastIpa,
} from '@/features/verbs/lib/regular'
import { type DrillSession, checkAnswer, createDrill, currentItem, isDrillDone, nextItem, revealAnswer } from '@/utils/drill/session'
import { createIpaPlayer } from '@/utils/ipa/player'
import { generateWordSoundSrc } from '@/utils/sounds/pronunciation'
import { cn } from '@/utils/ui'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import IconVolume from '~icons/tabler/volume'

export type RegularSession = DrillSession<RegularItem, RegularAnswer>

type Props = {
  items: RegularItem[]
  onFinish: (session: RegularSession) => void
  onExit: () => void
}

export default function RegularRun({ items, onFinish, onExit }: Props) {
  const [session, setSession] = useState<RegularSession>(() => createDrill(items))
  // The guards read this ref (updated synchronously) so a fast double key press cannot act twice
  const sessionRef = useRef(session)
  const update = useCallback((next: RegularSession) => {
    sessionRef.current = next
    setSession(next)
  }, [])

  const [value, setValue] = useState('')
  const valueRef = useRef(value)
  valueRef.current = value
  const inputRef = useRef<HTMLInputElement>(null)

  const player = useMemo(() => createIpaPlayer(() => undefined), [])
  useEffect(() => () => player.stop(), [player])

  const checked = session.checked

  // Each checked verb plays its past form once
  useEffect(() => {
    if (!checked) return
    const past = checked.item.verb.past
    player.play(past, generateWordSoundSrc(past, 'us'))
  }, [checked, player])

  // A new verb starts with an empty input, ready to type
  useEffect(() => {
    setValue('')
    inputRef.current?.focus()
  }, [session.index])

  const choose = useCallback(
    (sound: EdSound) => {
      const current = sessionRef.current
      if (current.checked !== null) return
      const past = valueRef.current
      if (past.trim() === '') {
        inputRef.current?.focus()
        return
      }
      const after = checkAnswer(current, { past, sound }, isRightRegular)
      if (after !== current) update(after)
    },
    [update],
  )

  const next = useCallback(() => {
    const current = sessionRef.current
    const after = nextItem(current)
    if (after === current) return
    update(after)
    if (isDrillDone(after)) onFinish(after)
  }, [onFinish, update])

  const onReveal = useCallback(() => {
    const current = sessionRef.current
    const after = revealAnswer(current)
    if (after !== current) update(after)
  }, [update])

  // Keys 1–3 pick a sound; Enter goes on once the verb is checked
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const index = ['1', '2', '3'].indexOf(event.key)
      if (index >= 0 && sessionRef.current.checked === null) {
        event.preventDefault()
        choose(ED_SOUNDS[index])
      } else if (event.key === 'Enter' && sessionRef.current.checked !== null) {
        // Only once checked: before that, Enter must still press a focused button such as Show answer or Exit
        event.preventDefault()
        next()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [choose, next])

  const item = currentItem(session)
  if (!item) return null

  const answered = checked !== null
  const answer = checked?.answer ?? null
  const spellingRight = answer !== null && isRightPast(answer.past, item.verb)
  const soundRight = answer !== null && answer.sound === item.sound
  const correctSoFar = session.results.filter((result) => result.correct).length
  const progress = session.items.length > 0 ? (session.index + 1) / session.items.length : 0
  const isLast = session.index + 1 === session.items.length
  const past = item.verb.past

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
          <p className="text-4xl font-semibold tracking-tight">{item.verb.base}</p>

          <div className="flex w-full max-w-sm flex-col items-center gap-4">
            <label className="flex w-full flex-col gap-1.5 text-left text-sm text-muted-foreground">
              Past form
              <input
                ref={inputRef}
                value={value}
                onChange={(event) => setValue(event.target.value)}
                readOnly={answered}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                aria-invalid={answered && !spellingRight}
                className={cn(
                  'h-12 w-full rounded-lg border bg-card px-4 text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  !answered ? 'border-border' : spellingRight ? 'border-accent text-accent' : 'border-destructive text-destructive',
                )}
              />
            </label>

            <div className="flex w-full flex-col gap-1.5 text-left text-sm text-muted-foreground">
              <span id="ed-sound">-ed sounds</span>
              <div className="grid grid-cols-3 gap-2" role="group" aria-labelledby="ed-sound">
                {ED_SOUNDS.map((sound, i) => {
                  const picked = answer?.sound === sound
                  const isAnswer = answered && item.sound === sound
                  return (
                    <Button
                      key={sound}
                      type="button"
                      variant="outline"
                      disabled={answered && !picked && !isAnswer}
                      aria-pressed={picked}
                      onClick={() => choose(sound)}
                      className={cn(
                        'h-12 text-lg',
                        isAnswer && 'border-accent text-accent',
                        picked && !soundRight && 'border-destructive text-destructive',
                      )}
                    >
                      /{sound}/<Keycap className="hidden text-foreground md:inline-flex">{i + 1}</Keycap>
                    </Button>
                  )
                })}
              </div>
            </div>

            {checked === null ? (
              <Button type="button" variant="ghost" className="h-11" onClick={onReveal}>
                Show answer
              </Button>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <p className={cn('text-sm font-medium', checked.correct ? 'text-accent' : 'text-destructive')}>
                  {checked.correct ? 'Correct' : 'It is'}
                </p>
                <div className="flex items-center gap-1">
                  <span className="text-2xl font-semibold">{past}</span>
                  <span className="text-lg text-muted-foreground">/{pastIpa(item)}/</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-11 w-11"
                    aria-label={`Play ${past}`}
                    onClick={() => player.play(past, generateWordSoundSrc(past, 'us'))}
                  >
                    <IconVolume className="h-5 w-5" aria-hidden />
                  </Button>
                </div>
                <p lang="vi" className="text-sm leading-relaxed text-muted-foreground">
                  {RULE_TIPS[item.rule]}
                </p>
                <p lang="vi" className="text-sm leading-relaxed text-muted-foreground">
                  {SOUND_TIPS[item.sound]}
                </p>
              </div>
            )}

            {answered && (
              <Button type="button" className="h-12 px-6 text-base shadow-2" onClick={next}>
                {isLast ? 'Finish' : 'Next'}
                <Keycap className="hidden text-foreground md:inline-flex">Enter</Keycap>
              </Button>
            )}
          </div>
        </Card>

        <p className="sr-only" aria-live="polite">
          {checked === null
            ? 'Type the past form, then pick how its ending sounds'
            : checked.correct
            ? 'Correct'
            : `Wrong. It is ${past}, ending in /${item.sound}/`}
        </p>
      </ScrollCenter>
    </ModeFrame>
  )
}
