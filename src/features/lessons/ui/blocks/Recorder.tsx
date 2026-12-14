import { getAttemptAudio, listAttempts, scoreAnswer } from '../../api'
import FeedbackView from './FeedbackView'
import { AttemptPlayer, IDLE, type PlayerState } from './attemptPlayer'
import { Button } from '@/components/ui/button'
import type { SpeakingAttempt } from '@/core/contract/speaking'
import { useRecorder } from '@/features/lessons/hooks/useRecorder'
import { blobToBase64, formatDuration, recordControlsAt } from '@/features/lessons/lib/recording'
import { cn } from '@/utils/ui'
import dayjs from 'dayjs'
import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import IconChevronDown from '~icons/tabler/chevron-down'
import IconHistory from '~icons/tabler/history'
import IconLoader from '~icons/tabler/loader-2'
import IconMicrophone from '~icons/tabler/microphone'
import IconPlayFilled from '~icons/tabler/player-play-filled'
import IconPlayerStop from '~icons/tabler/player-stop'
import IconStopFilled from '~icons/tabler/player-stop-filled'

type Props = {
  lessonId: string
  promptId: string
  /** The question the learner answers, sent to the grader. */
  prompt: string
  /** The lesson words the answer should use. */
  targets: string[]
}

const messageOf = (error: unknown) => (error instanceof Error ? error.message : String(error))

/** Plays the saved recordings one at a time and says which one is loading or playing. */
function useAttemptPlayer() {
  const [state, setState] = useState<PlayerState>(IDLE)
  const player = useMemo(
    () =>
      new AttemptPlayer(
        async (id) => {
          const { mimeType, base64 } = await getAttemptAudio(id)
          return `data:${mimeType};base64,${base64}`
        },
        (src) => new Audio(src),
        setState,
      ),
    [],
  )
  useEffect(() => () => player.stop(), [player])
  return { state, toggle: (id: string) => void player.toggle(id), stop: () => player.stop() }
}

type AttemptRowProps = {
  attempt: SpeakingAttempt
  open: boolean
  onToggleOpen: () => void
  playing: PlayerState
  onTogglePlay: () => void
  /** Under the better answer: a Try again button, or the Record controls once it was pressed here. */
  tryAgain: ReactNode
  /** Scroll this row to the top of the screen, once: its feedback was just graded after a Try again further down. */
  reveal: boolean
  onRevealed: () => void
}

/** One saved attempt: a play/stop button, when it was, how long, its score, and its feedback when opened. */
function AttemptRow({ attempt, open, onToggleOpen, playing, onTogglePlay, tryAgain, reveal, onRevealed }: AttemptRowProps) {
  const mine = playing.id === attempt.id ? playing.status : 'idle'
  const progress = attempt.durationMs > 0 ? Math.min(1, playing.positionMs / attempt.durationMs) : 0
  const score = attempt.feedback?.overall
  const row = useRef<HTMLLIElement>(null)
  const hide = () => {
    onToggleOpen()
    // The feedback is long; without this the learner is left far below the row they closed
    window.requestAnimationFrame(() => row.current?.scrollIntoView({ block: 'center', behavior: 'smooth' }))
  }
  useEffect(() => {
    if (!reveal) return
    row.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
    onRevealed()
  }, [reveal, onRevealed])
  return (
    <li ref={row} className={cn('rounded-lg border transition-colors', open ? 'border-border bg-muted/10' : 'border-transparent')}>
      <div className="flex items-center gap-3 px-2 py-1.5">
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={mine === 'idle' ? 'Play this attempt' : 'Stop playing'}
          aria-pressed={mine !== 'idle'}
          className={cn(
            'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors',
            mine === 'idle'
              ? 'border-border text-foreground hover:border-accent hover:text-accent'
              : 'border-accent bg-accent text-accent-foreground',
          )}
        >
          {mine === 'loading' ? (
            <IconLoader className="h-4 w-4 animate-spin" aria-hidden />
          ) : mine === 'playing' ? (
            <IconStopFilled className="h-3.5 w-3.5" aria-hidden />
          ) : (
            <IconPlayFilled className="ml-0.5 h-3.5 w-3.5" aria-hidden />
          )}
        </button>
        <button
          type="button"
          onClick={onToggleOpen}
          aria-expanded={open}
          className="flex min-w-0 flex-1 items-center gap-3 rounded-md px-2 py-1 text-left hover:bg-muted"
        >
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-foreground">{dayjs(attempt.createdAt).format('D MMM, HH:mm')}</span>
            <span className="font-mono text-xs tabular-nums text-muted-foreground">
              {mine === 'playing'
                ? `${formatDuration(playing.positionMs)} / ${formatDuration(attempt.durationMs)}`
                : formatDuration(attempt.durationMs)}
            </span>
          </span>
          <span
            className={cn(
              'rounded-full px-2.5 py-0.5 font-medium tabular-nums',
              score === undefined ? 'text-muted-foreground' : score >= 7 ? 'bg-accent/15 text-foreground' : 'bg-muted text-foreground',
            )}
          >
            {score ?? '–'}/10
          </span>
          <IconChevronDown
            className={cn('h-4 w-4 shrink-0 text-muted-foreground transition-transform', open && 'rotate-180')}
            aria-hidden
          />
        </button>
      </div>
      {mine === 'playing' ? (
        <div className="mx-3 mb-1.5 h-0.5 overflow-hidden rounded-full bg-muted" aria-hidden>
          <div className="h-full bg-accent transition-[width] duration-200 ease-linear" style={{ width: `${progress * 100}%` }} />
        </div>
      ) : null}
      {open ? (
        <div className="flex flex-col gap-2 px-2 pb-2">
          <FeedbackView attempt={attempt} tryAgain={tryAgain} />
          <button
            type="button"
            onClick={hide}
            className="self-center rounded-md px-3 py-1 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            Hide feedback
          </button>
        </div>
      ) : null}
    </li>
  )
}

/**
 * Records one spoken answer, sends it to be transcribed and graded, and shows the feedback with the earlier attempts at the
 * same prompt.
 */
export default function Recorder({ lessonId, promptId, prompt, targets }: Props) {
  const recorder = useRecorder()
  const [scoring, setScoring] = useState<'transcribing' | 'grading' | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [attempts, setAttempts] = useState<SpeakingAttempt[]>([])
  const [shown, setShown] = useState<string | null>(null)
  const [listOpen, setListOpen] = useState(false)
  // The attempt whose Try again started the recording: the Record controls are drawn there, under its better answer
  const [retryFrom, setRetryFrom] = useState<string | null>(null)
  // The attempt just graded after a Try again, to scroll to: the feedback the learner was reading closes above it
  const [reveal, setReveal] = useState<string | null>(null)
  const controlsAt = recordControlsAt({ retryFrom, shown, listOpen })
  const onRevealed = useCallback(() => setReveal(null), [])
  // Once that feedback is closed the controls are back at the top, and stay there
  useEffect(() => {
    if (retryFrom !== null && controlsAt === null) setRetryFrom(null)
  }, [retryFrom, controlsAt])
  const player = useAttemptPlayer()
  const hint = useRef<number>()
  const scores = attempts.flatMap((attempt) => (attempt.feedback ? [attempt.feedback.overall] : []))
  const best = scores.length > 0 ? Math.max(...scores) : null

  const load = useCallback(async () => {
    try {
      const all = await listAttempts(lessonId)
      setAttempts(all.filter((attempt) => attempt.promptId === promptId))
    } catch {
      // The list is a convenience; the recorder still works without it
    }
  }, [lessonId, promptId])

  useEffect(() => {
    void load()
  }, [load])
  useEffect(() => () => window.clearTimeout(hint.current), [])

  const score = async () => {
    if (!recorder.blob) return
    setError(null)
    setScoring('transcribing')
    // The server does both steps in one call; after a few seconds the transcript is usually done
    hint.current = window.setTimeout(() => setScoring('grading'), 8000)
    try {
      const attempt = await scoreAnswer({
        lessonId,
        promptId,
        prompt,
        targets,
        audioBase64: await blobToBase64(recorder.blob),
        mimeType: recorder.mimeType,
        durationMs: Math.round(recorder.elapsedMs),
      })
      recorder.reset()
      setShown(attempt.id)
      setListOpen(true)
      if (controlsAt !== null) setReveal(attempt.id)
      setRetryFrom(null)
      await load()
    } catch (cause) {
      setError(messageOf(cause))
    } finally {
      window.clearTimeout(hint.current)
      setScoring(null)
    }
  }

  // From an attempt's feedback: record the same prompt again, the Record controls taking the place of the button
  const tryAgain = (id: string) => {
    if (scoring !== null || recorder.state === 'recording' || recorder.state === 'asking') return
    player.stop()
    setRetryFrom(id)
    void recorder.start()
  }

  const controls = (
    <div className="flex flex-col gap-3">
      {recorder.state === 'unsupported' ? (
        <p className="text-sm text-muted-foreground">This browser cannot record audio.</p>
      ) : (
        <div className="flex flex-wrap items-center gap-2">
          {recorder.state === 'recording' ? (
            <Button size="sm" variant="destructive" onClick={recorder.stop}>
              <IconPlayerStop className="h-4 w-4" aria-hidden />
              Stop
            </Button>
          ) : (
            <Button
              size="sm"
              variant={recorder.state === 'recorded' ? 'outline' : 'default'}
              onClick={() => {
                player.stop()
                void recorder.start()
              }}
              disabled={recorder.state === 'asking' || scoring !== null}
            >
              <IconMicrophone className="h-4 w-4" aria-hidden />
              {recorder.state === 'recorded' ? 'Record again' : 'Record'}
            </Button>
          )}
          {recorder.state === 'recording' || recorder.state === 'recorded' ? (
            <span className="font-mono text-sm tabular-nums text-muted-foreground" role="timer">
              {recorder.state === 'recording' ? '● ' : ''}
              {formatDuration(recorder.elapsedMs)}
            </span>
          ) : null}
          {recorder.state === 'recorded' && recorder.url ? (
            <>
              <audio controls src={recorder.url} className="h-9 max-w-full" />
              <Button size="sm" onClick={() => void score()} disabled={scoring !== null}>
                {scoring === 'transcribing' ? 'Transcribing…' : scoring === 'grading' ? 'Grading…' : 'Score it'}
              </Button>
            </>
          ) : null}
        </div>
      )}

      {recorder.state === 'denied' ? (
        <p role="alert" className="text-sm text-destructive">
          Allow the microphone to record, then press Record again.
        </p>
      ) : null}
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}{' '}
          <Link to="/settings/ai" className="underline underline-offset-2">
            AI &amp; speech settings
          </Link>
        </p>
      ) : null}
    </div>
  )

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-dashed border-border p-3">
      {controlsAt === null ? controls : null}

      {attempts.length > 0 ? (
        <details className="group text-sm" open={listOpen} onToggle={(event) => setListOpen(event.currentTarget.open)}>
          <summary className="flex cursor-pointer list-none items-center gap-2.5 rounded-lg border border-border/60 bg-muted/20 px-3 py-2 transition-colors hover:bg-muted/50 [&::-webkit-details-marker]:hidden">
            <IconHistory className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
            <span className="font-medium text-foreground">Past attempts</span>
            <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
              {attempts.length}
            </span>
            <span className="ml-auto flex items-center gap-2 text-muted-foreground">
              {best !== null ? (
                <span>
                  Best <span className="font-medium tabular-nums text-foreground">{best}/10</span>
                </span>
              ) : null}
              <IconChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
            </span>
          </summary>
          <ul className="mt-2 flex flex-col gap-1">
            {attempts.map((attempt) => (
              <AttemptRow
                key={attempt.id}
                attempt={attempt}
                open={attempt.id === shown}
                onToggleOpen={() => setShown(attempt.id === shown ? null : attempt.id)}
                playing={player.state}
                onTogglePlay={() => player.toggle(attempt.id)}
                tryAgain={
                  controlsAt === attempt.id ? (
                    <div className="rounded-lg border border-dashed border-primary/40 bg-card p-3">{controls}</div>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => tryAgain(attempt.id)}
                      disabled={scoring !== null || recorder.state === 'recording' || recorder.state === 'asking'}
                    >
                      <IconMicrophone className="h-4 w-4" aria-hidden />
                      Try again
                    </Button>
                  )
                }
                reveal={reveal === attempt.id}
                onRevealed={onRevealed}
              />
            ))}
          </ul>
        </details>
      ) : null}
    </div>
  )
}
