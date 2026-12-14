import { ModeFrame } from '@/components/ModePage'
import ScrollCenter from '@/components/ScrollCenter'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Keycap } from '@/components/ui/keycap'
import { createPairSession, currentPairQuestion, isPairSessionDone, nextPair, pick, skip } from '@/features/ipa/lib/session'
import type { PairQuestion, PairSession } from '@/features/ipa/lib/session'
import { SOUND_CONTRASTS } from '@/resources/soundPairs'
import { type PlayerState, createIpaPlayer } from '@/utils/ipa/player'
import { isActivatableButton } from '@/utils/keyboard'
import { generateWordSoundSrc } from '@/utils/sounds/pronunciation'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useHotkeys } from 'react-hotkeys-hook'
import IconAlertTriangle from '~icons/tabler/alert-triangle'
import IconCheck from '~icons/tabler/check'
import IconReplay from '~icons/tabler/volume'
import IconX from '~icons/tabler/x'

// Enter/Space on a focused button must activate that button, not be swallowed by the hotkey
const ignoreFocusedButton = (e: KeyboardEvent) => isActivatableButton(e.target)

type Props = {
  questions: PairQuestion[]
  onFinish: (session: PairSession) => void
  onExit: () => void
}

export default function PairsRun({ questions, onFinish, onExit }: Props) {
  const [session, setSession] = useState(() => createPairSession(questions))
  // The guards read this ref (updated synchronously) so a double click or a repeating key cannot answer twice
  const sessionRef = useRef(session)
  const update = useCallback((nextSession: PairSession) => {
    sessionRef.current = nextSession
    setSession(nextSession)
  }, [])

  const [playerState, setPlayerState] = useState<PlayerState>({ playing: null, failed: new Set() })
  const player = useMemo(() => createIpaPlayer(setPlayerState), [])
  // Leaving the screen stops whatever is playing
  useEffect(() => () => player.stop(), [player])

  /** The side that "Hear both" is waiting to play: a first, then b once a has ended. */
  const hearBoth = useRef<{ stage: 'a' | 'b' | null; a: string; b: string }>({ stage: null, a: '', b: '' })

  // Each new question plays its word once. The index is the trigger: the same word can be the answer of two questions in a row.
  useEffect(() => {
    hearBoth.current.stage = null
    const current = sessionRef.current.questions[session.index]
    if (!current) return
    const word = current.pair[current.answer].word
    player.play(word, generateWordSoundSrc(word, 'us'))
  }, [player, session.index])

  // "Hear both" plays a, then b when a stops without failing
  useEffect(() => {
    const pending = hearBoth.current
    if (pending.stage === 'a' && playerState.playing === null) {
      if (playerState.failed.has(pending.a)) {
        pending.stage = null
      } else {
        pending.stage = 'b'
        player.play(pending.b, generateWordSoundSrc(pending.b, 'us'))
      }
    } else if (pending.stage === 'b' && playerState.playing === null) {
      pending.stage = null
    }
  }, [player, playerState])

  const replay = useCallback(() => {
    hearBoth.current.stage = null
    const current = currentPairQuestion(sessionRef.current)
    if (!current) return
    const word = current.pair[current.answer].word
    player.play(word, generateWordSoundSrc(word, 'us'))
  }, [player])

  const playBoth = useCallback(() => {
    const current = currentPairQuestion(sessionRef.current)
    if (!current) return
    hearBoth.current = { stage: 'a', a: current.pair.a.word, b: current.pair.b.word }
    player.play(current.pair.a.word, generateWordSoundSrc(current.pair.a.word, 'us'))
  }, [player])

  const onPick = useCallback(
    (side: 'a' | 'b') => {
      const before = sessionRef.current
      const after = pick(before, side)
      if (after === before) return
      update(after)
    },
    [update],
  )

  const onNext = useCallback(() => {
    const after = nextPair(sessionRef.current)
    if (after === sessionRef.current) return
    update(after)
    if (isPairSessionDone(after)) onFinish(after)
  }, [onFinish, update])

  const onSkip = useCallback(() => {
    const after = skip(sessionRef.current)
    if (after === sessionRef.current) return
    update(after)
    if (isPairSessionDone(after)) onFinish(after)
  }, [onFinish, update])

  useHotkeys('1', () => onPick('a'), [onPick])
  useHotkeys('2', () => onPick('b'), [onPick])
  useHotkeys('space,r', replay, { preventDefault: true, ignoreEventWhen: ignoreFocusedButton }, [replay])
  useHotkeys('enter', onNext, { preventDefault: true, ignoreEventWhen: ignoreFocusedButton }, [onNext])

  const question = currentPairQuestion(session)
  if (!question) return null

  const answered = session.picked !== null
  const isCorrect = session.picked === question.answer
  const asked = question.pair[question.answer]
  const askedFailed = playerState.failed.has(asked.word)
  const contrast = SOUND_CONTRASTS.find((entry) => entry.id === question.pair.contrast)
  const correctSoFar = session.results.filter((result) => result.correct).length
  const progress = session.questions.length > 0 ? (session.index + 1) / session.questions.length : 0

  return (
    <ModeFrame>
      <ScrollCenter className="max-w-3xl gap-8">
        <div className="flex w-full flex-col gap-3">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span className="num">
              {session.index + 1} / {session.questions.length} · {correctSoFar} correct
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

        <Card className="flex min-h-[10rem] w-full flex-col items-center justify-center gap-3 rounded-2xl p-6 text-center shadow-2 sm:p-8">
          <p className="text-sm text-muted-foreground">Which word did you hear?</p>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="h-16 w-16 rounded-full shadow-2"
            aria-label="Replay"
            onClick={replay}
          >
            <IconReplay className="h-7 w-7" aria-hidden />
          </Button>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            Replay <Keycap>Space</Keycap>
          </span>
          {askedFailed ? (
            <div className="flex flex-col items-center gap-2">
              <p role="status" className="flex items-center gap-1.5 text-sm text-destructive">
                <IconAlertTriangle className="h-4 w-4" aria-hidden />
                Couldn&apos;t load this word
              </p>
              {!answered && (
                <Button variant="outline" className="h-11" onClick={onSkip}>
                  Skip
                </Button>
              )}
            </div>
          ) : null}
        </Card>

        <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-2">
          {(['a', 'b'] as const).map((side, index) => {
            const word = question.pair[side]
            const isAnswer = side === question.answer
            const isChosen = session.picked === side
            const state = !answered
              ? 'border-border bg-card text-card-foreground shadow-1 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-2 active:scale-[0.99]'
              : isAnswer
              ? 'border-accent bg-accent/10 text-foreground shadow-1 animate-pop'
              : isChosen
              ? 'border-destructive bg-destructive/10 text-foreground shadow-1 animate-shake'
              : 'border-border bg-card text-muted-foreground shadow-1'
            return (
              <button
                key={side}
                type="button"
                disabled={answered}
                onClick={() => onPick(side)}
                className={`flex min-h-[72px] w-full items-center gap-3 rounded-xl border px-4 text-left transition-[transform,box-shadow,border-color,background-color] duration-fast ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${state}`}
              >
                <Keycap className="shrink-0">{index + 1}</Keycap>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-medium">{word.word}</span>
                  <span className="block text-sm text-muted-foreground">/{word.ipa}/</span>
                </span>
                {answered && isAnswer && <IconCheck aria-hidden="true" className="h-5 w-5 shrink-0 text-accent" />}
                {answered && isChosen && !isAnswer && <IconX aria-hidden="true" className="h-5 w-5 shrink-0 text-destructive" />}
              </button>
            )
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          {answered ? (isCorrect ? 'Correct' : `Wrong. It was ${asked.word}`) : 'Listen and pick the word you heard'}
        </p>

        {answered && (
          <div className="flex w-full flex-col items-center gap-3">
            <p className={isCorrect ? 'text-sm font-medium text-accent' : 'text-sm font-medium text-destructive'}>
              {isCorrect ? 'Correct' : `It was "${asked.word}"`}
            </p>
            {contrast ? (
              <p lang="vi" className="max-w-xl text-center text-sm leading-relaxed text-muted-foreground">
                {contrast.tip}
              </p>
            ) : null}
            <div className="flex flex-wrap justify-center gap-3">
              <Button variant="outline" className="h-11" onClick={playBoth}>
                Hear both
              </Button>
              <Button className="h-12 px-6 text-base shadow-2" onClick={onNext}>
                {session.index + 1 === session.questions.length ? 'Finish' : 'Next'}
                <Keycap className="hidden text-foreground md:inline-flex">Enter</Keycap>
              </Button>
            </div>
          </div>
        )}
      </ScrollCenter>
    </ModeFrame>
  )
}
