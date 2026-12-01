import FeedbackView from './FeedbackView'
import { Button } from '@/components/ui/button'
import { call } from '@/data/rpc'
import type { SpeakingAttempt } from '@/data/speaking'
import { useRecorder } from '@/hooks/useRecorder'
import { blobToBase64, formatDuration } from '@/utils/lessons/recording'
import dayjs from 'dayjs'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import IconMicrophone from '~icons/tabler/microphone'
import IconPlayerPlay from '~icons/tabler/player-play'
import IconPlayerStop from '~icons/tabler/player-stop'

type Props = {
  lessonId: string
  promptId: string
  /** The question the learner answers, sent to the grader. */
  prompt: string
  /** The lesson words the answer should use. */
  targets: string[]
}

const messageOf = (error: unknown) => (error instanceof Error ? error.message : String(error))

/** Plays a saved attempt's recording, fetched from the server on demand. */
function PlayAttempt({ attemptId }: { attemptId: string }) {
  const [busy, setBusy] = useState(false)
  const play = async () => {
    setBusy(true)
    try {
      const { mimeType, base64 } = await call('speaking.audio', attemptId)
      await new Audio(`data:${mimeType};base64,${base64}`).play()
    } catch {
      // A missing recording only means there is nothing to play
    } finally {
      setBusy(false)
    }
  }
  return (
    <Button size="icon" variant="ghost" className="h-9 w-9" onClick={() => void play()} disabled={busy} aria-label="Play this attempt">
      <IconPlayerPlay className="h-4 w-4" aria-hidden />
    </Button>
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
  const hint = useRef<number>()

  const load = useCallback(async () => {
    try {
      const all = await call('speaking.attempts', lessonId)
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
      const attempt = await call('speaking.score', {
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
      await load()
    } catch (cause) {
      setError(messageOf(cause))
    } finally {
      window.clearTimeout(hint.current)
      setScoring(null)
    }
  }

  const current = attempts.find((attempt) => attempt.id === shown)

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-dashed border-border p-3">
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
              onClick={() => void recorder.start()}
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

      {current ? <FeedbackView attempt={current} /> : null}

      {attempts.length > 0 ? (
        <details className="text-sm">
          <summary className="cursor-pointer text-muted-foreground">
            {attempts.length} {attempts.length === 1 ? 'attempt' : 'attempts'}
          </summary>
          <ul className="mt-2 flex flex-col gap-1">
            {attempts.map((attempt) => (
              <li key={attempt.id} className="flex items-center gap-2">
                <PlayAttempt attemptId={attempt.id} />
                <button
                  type="button"
                  onClick={() => setShown(attempt.id === shown ? null : attempt.id)}
                  className="flex flex-1 items-center justify-between gap-3 rounded-md px-2 py-1 text-left hover:bg-muted"
                  aria-expanded={attempt.id === shown}
                >
                  <span className="text-muted-foreground">{dayjs(attempt.createdAt).format('D MMM, HH:mm')}</span>
                  <span className="font-medium tabular-nums text-foreground">{attempt.feedback?.overall ?? '–'}/10</span>
                </button>
              </li>
            ))}
          </ul>
        </details>
      ) : null}
    </div>
  )
}
