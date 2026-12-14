import { fluencyLine } from './FeedbackView'
import { ConversationLines } from './RolePlayChat'
import { SpeakLine } from '@/components/SpeakLine'
import { Button } from '@/components/ui/button'
import type { RolePlaySession } from '@/core/contract/rolePlay'
import type { SpeakingCriterion } from '@/core/contract/speaking'
import { conversationPace, modelLines } from '@/features/lessons/lib/rolePlay'
import { speakSentence, stopSpeaking } from '@/utils/grammar/speak'
import { cn } from '@/utils/ui'
import { useEffect, useRef, useState } from 'react'
import IconArrowsExchange from '~icons/tabler/arrows-exchange'
import IconCheck from '~icons/tabler/check'
import IconChevronDown from '~icons/tabler/chevron-down'
import IconPlayerPlay from '~icons/tabler/player-play'
import IconPlayerStop from '~icons/tabler/player-stop'
import IconRefresh from '~icons/tabler/refresh'

/** The four criteria of the speaking feedback, named for what they mean in a role-play. */
const CRITERIA: { id: SpeakingCriterion; label: string }[] = [
  { id: 'task', label: 'Did your card' },
  { id: 'vocabulary', label: 'Phrases' },
  { id: 'grammar', label: 'Grammar' },
  { id: 'coherence', label: 'Flow' },
]

const heading = 'text-xs font-semibold uppercase tracking-wide text-muted-foreground'

/** Reads the model conversation line after line; pressing again, or leaving, stops it. */
function usePlayAll(lines: string[]) {
  const [index, setIndex] = useState<number | null>(null)
  const run = useRef(0)
  useEffect(
    () => () => {
      run.current++
      stopSpeaking()
    },
    [],
  )
  const stop = () => {
    run.current++
    stopSpeaking()
    setIndex(null)
  }
  const play = (from: number) => {
    const mine = ++run.current
    if (from >= lines.length) return setIndex(null)
    setIndex(from)
    const started = speakSentence(lines[from], () => {
      if (mine === run.current) play(from + 1)
    })
    if (!started) setIndex(null)
  }
  return { index, toggle: () => (index === null ? play(0) : stop()) }
}

type Props = {
  session: RolePlaySession
  /** Present for the conversation just finished; past ones are only read. */
  onTryAgain?: () => void
  onSwitchRoles?: () => void
}

/** The grading of a finished role-play: the scores, what to fix, the phrases, and a model conversation to listen to. */
export default function RolePlayFeedback({ session, onTryAgain, onSwitchRoles }: Props) {
  const feedback = session.feedback
  const [showLines, setShowLines] = useState(false)
  const model = modelLines(feedback?.better ?? '')
  const playAll = usePlayAll(model.map((line) => line.text))
  const pace = conversationPace(session.turns)
  const turns = session.turns.filter((turn) => turn.speaker === 'learner').length
  if (!feedback) return null

  return (
    <div className="flex flex-col gap-5 rounded-xl border border-border bg-card p-4 text-sm sm:p-5">
      <div className="flex flex-col gap-4">
        <p className="flex items-baseline gap-1.5">
          <span className="text-4xl font-semibold tabular-nums text-foreground">{feedback.overall}</span>
          <span className="text-muted-foreground">/10</span>
          <span className="ml-2 text-xs text-muted-foreground">
            {turns} {turns === 1 ? 'turn' : 'turns'}
          </span>
        </p>
        <ul className="flex flex-col gap-3">
          {CRITERIA.map(({ id, label }) => {
            const criterion = feedback.criteria[id]
            return (
              <li key={id} className="flex flex-col gap-1">
                <div className="grid grid-cols-[minmax(0,7rem)_minmax(0,1fr)_1.5rem] items-center gap-3">
                  <span className="font-medium text-foreground">{label}</span>
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden>
                    <div className="h-full rounded-full bg-primary" style={{ width: `${criterion.score * 10}%` }} />
                  </div>
                  <span className="text-right tabular-nums text-muted-foreground">{criterion.score}</span>
                </div>
                {criterion.comment ? (
                  <p lang="vi" className="text-xs leading-relaxed text-muted-foreground">
                    {criterion.comment}
                  </p>
                ) : null}
              </li>
            )
          })}
        </ul>
      </div>
      {pace ? <p className="-mt-2 text-xs text-muted-foreground">{fluencyLine(pace)}</p> : null}

      {feedback.corrections.length > 0 ? (
        <section className="flex flex-col gap-2 border-t border-border pt-4">
          <h4 className={heading}>Fix these</h4>
          <ul className="flex flex-col gap-3">
            {feedback.corrections.map((correction, i) => (
              <li key={i} className="flex flex-col gap-0.5">
                <span className="text-muted-foreground line-through">{correction.original}</span>
                <span className="font-medium text-emerald-700 dark:text-emerald-300">
                  {correction.corrected}
                  <SpeakLine text={correction.corrected} />
                </span>
                <span lang="vi" className="text-xs text-muted-foreground">
                  {correction.why}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {feedback.used.length + feedback.couldUse.length > 0 ? (
        <section className="flex flex-col gap-2 border-t border-border pt-4">
          <h4 className={heading}>Phrases</h4>
          <div className="flex flex-wrap gap-1.5">
            {feedback.used.map((phrase) => (
              <span
                key={`used-${phrase}`}
                className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-700 dark:text-emerald-300"
              >
                <IconCheck className="h-3.5 w-3.5" aria-label="used" />
                {phrase}
              </span>
            ))}
            {feedback.couldUse.map((phrase) => (
              <span key={`try-${phrase}`} className="rounded-full border border-border px-2.5 py-0.5 text-muted-foreground">
                Try: {phrase}
              </span>
            ))}
          </div>
        </section>
      ) : null}

      {model.length > 0 ? (
        <section className="flex flex-col gap-2 rounded-lg bg-primary/5 p-3">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-primary">Model conversation</h4>
            <Button size="sm" variant="ghost" onClick={playAll.toggle} className="h-8">
              {playAll.index === null ? (
                <IconPlayerPlay className="h-4 w-4" aria-hidden />
              ) : (
                <IconPlayerStop className="h-4 w-4" aria-hidden />
              )}
              {playAll.index === null ? 'Play all' : 'Stop'}
            </Button>
          </div>
          <ol className="flex flex-col gap-1.5">
            {model.map((line, i) => (
              <li
                key={i}
                className={cn(
                  'rounded-md px-1.5 py-0.5 leading-relaxed text-foreground transition-colors',
                  playAll.index === i && 'bg-primary/10',
                )}
              >
                {line.name ? <span className="mr-1.5 text-muted-foreground">{line.name}</span> : null}
                {line.text}
                <SpeakLine text={line.text} />
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      <section className="flex flex-col gap-3 border-t border-border pt-4">
        <button
          type="button"
          onClick={() => setShowLines((open) => !open)}
          aria-expanded={showLines}
          className="flex items-center gap-1.5 self-start rounded-md px-1 text-muted-foreground hover:text-foreground"
        >
          <IconChevronDown className={cn('h-4 w-4 transition-transform', showLines && 'rotate-180')} aria-hidden />
          {showLines ? 'Hide conversation' : 'Show conversation'}
        </button>
        {showLines ? <ConversationLines session={session} /> : null}
      </section>

      {onTryAgain || onSwitchRoles ? (
        <div className="flex flex-wrap gap-2">
          {onTryAgain ? (
            <Button size="sm" onClick={onTryAgain}>
              <IconRefresh className="h-4 w-4" aria-hidden />
              Try again
            </Button>
          ) : null}
          {onSwitchRoles ? (
            <Button size="sm" variant="outline" onClick={onSwitchRoles}>
              <IconArrowsExchange className="h-4 w-4" aria-hidden />
              Switch roles
            </Button>
          ) : null}
        </div>
      ) : null}

      <p className="text-xs text-muted-foreground">
        Graded by {session.agentId}
        {session.transcriberId ? ` · transcribed by ${session.transcriberId}` : ''}
      </p>
    </div>
  )
}
