import { finishRolePlay, getRolePlayAudio, takeRolePlayTurn, undoRolePlayTurn } from '../../api'
import { Transcript } from './FeedbackView'
import { AttemptPlayer, IDLE, type PlayerState } from './attemptPlayer'
import { SpeakLine } from '@/components/SpeakLine'
import { LessonSpeechContext } from '@/components/SpeakLine'
import { Button } from '@/components/ui/button'
import type { RolePlaySession, RolePlayTurn } from '@/core/contract/rolePlay'
import { otherSide, sideIndex } from '@/core/contract/rolePlay'
import { useRecorder } from '@/features/lessons/hooks/useRecorder'
import { blobToBase64, formatDuration } from '@/features/lessons/lib/recording'
import { aiLineToRead, usedPhrases } from '@/features/lessons/lib/rolePlay'
import { stopSpeaking } from '@/utils/grammar/speak'
import { cn } from '@/utils/ui'
import { type KeyboardEvent, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import IconArrowBackUp from '~icons/tabler/arrow-back-up'
import IconCheck from '~icons/tabler/check'
import IconFlag from '~icons/tabler/flag'
import IconLoader from '~icons/tabler/loader-2'
import IconMicrophone from '~icons/tabler/microphone'
import IconPlayFilled from '~icons/tabler/player-play-filled'
import IconStopFilled from '~icons/tabler/player-stop-filled'
import IconSend from '~icons/tabler/send'

const messageOf = (error: unknown) => (error instanceof Error ? error.message : String(error))

const initial = (name: string) => name.trim().charAt(0).toUpperCase() || '?'

/** The names of the two sides of a session: the AI's card and the learner's. */
export function namesOf(session: RolePlaySession) {
  return {
    ai: session.scenario.roles[sideIndex(otherSide(session.learnerRole))].name,
    learner: session.scenario.roles[sideIndex(session.learnerRole)].name,
  }
}

/** Plays the learner's recorded lines one at a time, as the speaking attempts are played. */
function useLinePlayer(sessionId: string) {
  const [state, setState] = useState<PlayerState>(IDLE)
  const player = useMemo(
    () =>
      new AttemptPlayer(
        async (key) => {
          const { mimeType, base64 } = await getRolePlayAudio(sessionId, Number(key))
          return `data:${mimeType};base64,${base64}`
        },
        (src) => new Audio(src),
        setState,
      ),
    [sessionId],
  )
  useEffect(() => () => player.stop(), [player])
  return { state, toggle: (index: number) => void player.toggle(String(index)), stop: () => player.stop() }
}

type LineProps = {
  turn: RolePlayTurn
  name: string
  playing?: PlayerState
  onPlay?: () => void
}

/** One line of the conversation: the AI's on the left with a speaker, the learner's on the right with its recording. */
function Line({ turn, name, playing, onPlay }: LineProps) {
  const mine = turn.speaker === 'learner'
  return (
    <li className={cn('flex items-start gap-2.5', mine && 'flex-row-reverse')}>
      <span
        aria-hidden
        className={cn(
          'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold',
          mine ? 'bg-primary/15 text-primary' : 'bg-violet-500/15 text-violet-700 dark:text-violet-300',
        )}
      >
        {mine ? 'You' : initial(name)}
      </span>
      <div className={cn('flex max-w-[80%] flex-col gap-1', mine && 'items-end')}>
        <span className="sr-only">{mine ? 'You' : name}:</span>
        <p
          className={cn(
            'rounded-2xl px-3.5 py-2 text-sm leading-relaxed text-foreground sm:text-base',
            mine ? 'rounded-tr-md bg-primary/10' : 'rounded-tl-md bg-muted',
          )}
        >
          {mine ? <Transcript text={turn.text} unclear={turn.unclear ?? []} /> : turn.text}
          {mine ? null : <SpeakLine text={turn.text} label={`Play ${name}'s line`} />}
        </p>
        {mine && onPlay ? (
          <button
            type="button"
            onClick={onPlay}
            aria-label={playing?.status === 'playing' ? 'Stop your recording' : 'Play your recording'}
            className="flex items-center gap-1.5 rounded-md px-1.5 py-0.5 font-mono text-xs tabular-nums text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            {playing?.status === 'loading' ? (
              <IconLoader className="h-3.5 w-3.5 animate-spin" aria-hidden />
            ) : playing?.status === 'playing' ? (
              <IconStopFilled className="h-3 w-3" aria-hidden />
            ) : (
              <IconPlayFilled className="h-3 w-3" aria-hidden />
            )}
            {formatDuration(turn.durationMs ?? 0)}
            {turn.fluency ? <span className="font-sans">· {turn.fluency.wordsPerMinute} wpm</span> : null}
          </button>
        ) : null}
      </div>
    </li>
  )
}

/** The lines of a conversation, read-only: for a finished or past one. */
export function ConversationLines({ session }: { session: RolePlaySession }) {
  const names = namesOf(session)
  const player = useLinePlayer(session.id)
  return (
    <ol className="flex flex-col gap-3">
      {session.turns.map((turn, index) => (
        <Line
          key={index}
          turn={turn}
          name={turn.speaker === 'ai' ? names.ai : names.learner}
          playing={player.state.id === String(index) ? player.state : undefined}
          onPlay={turn.audioFile ? () => player.toggle(index) : undefined}
        />
      ))}
    </ol>
  )
}

type Waiting = 'sending' | 'answering' | 'undoing' | 'grading' | null

type ChatProps = {
  session: RolePlaySession
  onSession: (session: RolePlaySession) => void
}

/**
 * The conversation while it runs: the phrase chips, the lines, and the dock to record the next line, take it back or
 * finish. The AI's lines are read aloud as they arrive, never over a recording.
 */
export default function RolePlayChat({ session, onSession }: ChatProps) {
  const speech = useContext(LessonSpeechContext)
  const recorder = useRecorder(60_000)
  const player = useLinePlayer(session.id)
  const [waiting, setWaiting] = useState<Waiting>(null)
  const [error, setError] = useState<string | null>(null)
  const [cardOpen, setCardOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const end = useRef<HTMLDivElement>(null)
  const hint = useRef<number>()
  const lastRead = useRef(-1)

  const names = namesOf(session)
  const learnerCard = session.scenario.roles[sideIndex(session.learnerRole)]
  const learnerLines = session.turns.filter((turn) => turn.speaker === 'learner').map((turn) => turn.text)
  const used = usedPhrases(session.scenario.phrases, learnerLines)
  const turnNumber = learnerLines.length + (session.done ? 0 : 1)
  const recording = recorder.state === 'recording' || recorder.state === 'asking'

  // Focus the conversation so Space records at once; the latest line stays in view
  useEffect(() => {
    root.current?.focus({ preventScroll: true })
  }, [])
  // Braces matter: Chromium's scrollIntoView now returns a Promise, which React would take for a clean-up
  useEffect(() => {
    void end.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [session.turns.length, waiting])
  useEffect(() => () => window.clearTimeout(hint.current), [])

  // Read each new AI line once, unless the learner is recording (the microphone must not hear it)
  useEffect(() => {
    if (recording) return
    const next = aiLineToRead(session.turns, lastRead.current)
    lastRead.current = next.lastRead
    if (next.index !== null) speech?.play(session.turns[next.index].text)
  }, [session.turns, recording, speech])

  const run = async (state: Waiting, task: () => Promise<RolePlaySession>) => {
    setError(null)
    setWaiting(state)
    try {
      onSession(await task())
      return true
    } catch (cause) {
      setError(messageOf(cause))
      return false
    } finally {
      window.clearTimeout(hint.current)
      setWaiting(null)
    }
  }

  const record = () => {
    if (waiting !== null || session.done) return
    stopSpeaking()
    player.stop()
    setError(null)
    void recorder.start()
  }

  const send = async () => {
    const blob = recorder.blob
    if (!blob || waiting !== null) return
    // The server transcribes, then asks the AI, in one call; after a few seconds the transcript is usually done
    hint.current = window.setTimeout(() => setWaiting('answering'), 5000)
    const ok = await run('sending', async () =>
      takeRolePlayTurn({
        sessionId: session.id,
        audioBase64: await blobToBase64(blob),
        mimeType: recorder.mimeType,
        durationMs: Math.round(recorder.elapsedMs),
      }),
    )
    if (ok) recorder.reset()
  }

  const undo = () => {
    stopSpeaking()
    recorder.reset()
    void run('undoing', () => undoRolePlayTurn(session.id))
  }

  const finish = () => {
    stopSpeaking()
    player.stop()
    void run('grading', () => finishRolePlay(session.id))
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== ' ' || event.repeat) return
    const target = event.target as HTMLElement
    if (target.closest('input, textarea, select, button, a, audio, [contenteditable="true"]')) return
    event.preventDefault()
    if (recorder.state === 'recording') recorder.stop()
    else if (recorder.state !== 'recorded') record()
  }

  return (
    <div
      ref={root}
      tabIndex={-1}
      onKeyDown={onKeyDown}
      className="flex flex-col overflow-hidden rounded-xl border border-border bg-card outline-none"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2.5 text-sm">
        <span>
          <span className="font-medium text-foreground">You</span> <span className="text-muted-foreground">{names.learner}</span>
          <span className="mx-1.5 text-muted-foreground">·</span>
          <span className="font-medium text-foreground">AI</span> <span className="text-muted-foreground">{names.ai}</span>
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <span className="tabular-nums">{session.done ? 'Done' : `Turn ${turnNumber}`}</span>
          <span aria-hidden>·</span>
          <button
            type="button"
            onClick={() => setCardOpen((open) => !open)}
            aria-expanded={cardOpen}
            className="rounded px-1 underline decoration-dotted underline-offset-4 hover:text-foreground"
          >
            Your card
          </button>
        </span>
      </div>

      {cardOpen ? (
        <div className="flex flex-col gap-1.5 border-b border-border bg-muted/30 px-4 py-3 text-sm">
          <p className="text-foreground">
            <span className="font-medium">{learnerCard.label}:</span> {learnerCard.card}
          </p>
          <ul className="list-disc pl-5 text-muted-foreground">
            {learnerCard.rules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="flex flex-wrap gap-1.5 border-b border-border px-4 py-2.5" aria-label="Phrases to use">
        {session.scenario.phrases.map((phrase) => {
          const on = used.has(phrase)
          return (
            <span
              key={phrase}
              className={cn(
                'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs transition-colors sm:text-sm',
                on
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : 'border-border text-muted-foreground',
              )}
            >
              {on ? <IconCheck className="h-3.5 w-3.5" aria-label="used" /> : null}
              {phrase}
            </span>
          )
        })}
      </div>

      <div className="flex max-h-[28rem] flex-col gap-3 overflow-y-auto px-4 py-4">
        {session.turns.length === 0 && waiting === null ? (
          <p className="text-center text-sm text-muted-foreground">You start. Press Record and say your first line.</p>
        ) : null}
        <ol className="flex flex-col gap-3">
          {session.turns.map((turn, index) => (
            <Line
              key={index}
              turn={turn}
              name={turn.speaker === 'ai' ? names.ai : names.learner}
              playing={player.state.id === String(index) ? player.state : undefined}
              onPlay={turn.audioFile ? () => player.toggle(index) : undefined}
            />
          ))}
          {waiting === 'sending' || waiting === 'answering' ? (
            <li className={cn('flex items-center gap-2 text-sm text-muted-foreground', waiting === 'sending' && 'self-end')}>
              <span className="flex items-center gap-2 rounded-2xl border border-dashed border-border px-3.5 py-2">
                <IconLoader className="h-4 w-4 animate-spin" aria-hidden />
                {waiting === 'sending' ? 'Transcribing…' : `${names.ai} is answering…`}
              </span>
            </li>
          ) : null}
        </ol>
        {error ? (
          <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
            {error}{' '}
            {/Nothing was heard/.test(error) ? null : (
              <Link to="/settings/ai" className="underline underline-offset-2">
                AI &amp; speech settings
              </Link>
            )}
          </p>
        ) : null}
        <div ref={end} />
      </div>

      <div className="border-t border-border px-4 py-3">
        {session.done ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm text-muted-foreground">Conversation over</span>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="ghost" onClick={undo} disabled={waiting !== null}>
                <IconArrowBackUp className="h-4 w-4" aria-hidden />
                Undo turn
              </Button>
              <Button size="sm" onClick={finish} disabled={waiting !== null}>
                {waiting === 'grading' ? (
                  <IconLoader className="h-4 w-4 animate-spin" aria-hidden />
                ) : (
                  <IconFlag className="h-4 w-4" aria-hidden />
                )}
                {waiting === 'grading' ? 'Grading…' : 'Get feedback'}
              </Button>
            </div>
          </div>
        ) : recorder.state === 'unsupported' ? (
          <p className="text-sm text-muted-foreground">This browser cannot record audio.</p>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            {recorder.state === 'recording' ? (
              <button
                type="button"
                onClick={recorder.stop}
                aria-label="Stop recording"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-destructive text-destructive-foreground shadow-1 transition hover:bg-destructive/90"
              >
                <IconStopFilled className="h-4 w-4" aria-hidden />
              </button>
            ) : (
              <button
                type="button"
                onClick={record}
                disabled={waiting !== null || recorder.state === 'asking'}
                aria-label={recorder.state === 'recorded' ? 'Record again' : 'Record'}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-1 transition hover:border-primary hover:text-primary disabled:opacity-50"
              >
                <IconMicrophone className="h-5 w-5" aria-hidden />
              </button>
            )}

            <div className="flex min-w-0 flex-1 flex-col">
              {recorder.state === 'recording' ? (
                <span className="text-sm font-medium tabular-nums text-foreground" role="timer">
                  <span className="text-destructive">●</span> Recording {formatDuration(recorder.elapsedMs)}
                </span>
              ) : recorder.state === 'recorded' && recorder.url ? (
                <audio controls src={recorder.url} className="h-9 w-full max-w-xs" />
              ) : (
                <span className="text-sm font-medium text-foreground">
                  {waiting === 'sending' || waiting === 'answering' ? 'Wait for the answer' : 'Your turn'}
                </span>
              )}
              <span className="text-xs text-muted-foreground">
                {recorder.state === 'recording'
                  ? 'Press stop (or Space) when you finish.'
                  : recorder.state === 'recorded'
                  ? 'Listen if you like, then send it.'
                  : recorder.state === 'denied'
                  ? 'Allow the microphone, then press Record again.'
                  : 'Press Record or Space, then say your line.'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {recorder.state === 'recorded' ? (
                <Button size="sm" onClick={() => void send()} disabled={waiting !== null}>
                  <IconSend className="h-4 w-4" aria-hidden />
                  Send
                </Button>
              ) : null}
              {learnerLines.length > 0 ? (
                <>
                  <Button size="sm" variant="ghost" onClick={undo} disabled={waiting !== null || recording}>
                    <IconArrowBackUp className="h-4 w-4" aria-hidden />
                    Undo turn
                  </Button>
                  <Button size="sm" variant="outline" onClick={finish} disabled={waiting !== null || recording}>
                    {waiting === 'grading' ? (
                      <IconLoader className="h-4 w-4 animate-spin" aria-hidden />
                    ) : (
                      <IconFlag className="h-4 w-4" aria-hidden />
                    )}
                    {waiting === 'grading' ? 'Grading…' : 'Finish'}
                  </Button>
                </>
              ) : null}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
