import { IpaUnderWords } from '@/components/LessonIpa'
import { SpeakLine } from '@/components/SpeakLine'
import { CopyButton } from '@/components/ui/copy-button'
import type { Fluency, SpeakingAttempt, SpeakingCriterion } from '@/core/contract/speaking'
import { cn } from '@/utils/ui'
import type { ReactNode } from 'react'

const CRITERIA: { id: SpeakingCriterion; label: string }[] = [
  { id: 'task', label: 'Answers the question' },
  { id: 'vocabulary', label: "Uses the lesson's words" },
  { id: 'grammar', label: 'Grammar' },
  { id: 'coherence', label: 'Length and flow' },
]

/** The transcript with the words the transcriber was unsure of underlined. */
export function Transcript({ text, unclear }: { text: string; unclear: string[] }) {
  if (unclear.length === 0) return <>{text}</>
  const unsure = new Set(unclear.map((word) => word.toLowerCase()))
  return (
    <>
      {text.split(/(\s+)/).map((part, i) => {
        const bare = part.replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu, '').toLowerCase()
        return unsure.has(bare) ? (
          <span key={i} title="May be unclear" className="underline decoration-dotted decoration-2 underline-offset-4">
            {part}
          </span>
        ) : (
          part
        )
      })}
    </>
  )
}

export function Chips({ words, tone }: { words: string[]; tone: 'used' | 'could' }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {words.map((word) => (
        <span
          key={word}
          className={cn(
            'rounded-full border px-2.5 py-0.5 text-sm',
            tone === 'used' ? 'border-accent/40 bg-accent/10 text-foreground' : 'border-border bg-muted text-foreground',
          )}
        >
          {word}
        </span>
      ))}
    </div>
  )
}

/** The measured pace line: how fast the learner spoke and where they paused over a second. */
export function fluencyLine(fluency: Fluency): string {
  const pace = `Pace ${fluency.wordsPerMinute} words/min · ${fluency.speechSeconds} s of speech`
  return fluency.longPauses === 0
    ? `${pace} · no pauses over 1 s`
    : `${pace} · ${fluency.longPauses} ${fluency.longPauses === 1 ? 'pause' : 'pauses'} over 1 s (longest ${fluency.longestPauseSeconds} s)`
}

/**
 * The grading of one spoken answer: the score, four criteria, the transcript, the corrections and a better answer. The
 * corrected sentences and the better answer can be heard, to say them after the voice; `tryAgain` (a Try again button,
 * or the Record controls once it was pressed) sits under the better answer.
 */
export default function FeedbackView({ attempt, tryAgain }: { attempt: SpeakingAttempt; tryAgain?: ReactNode }) {
  const feedback = attempt.feedback
  const fluency = attempt.fluency
  return (
    <div className="flex flex-col gap-4 rounded-lg border border-border bg-muted/20 p-4 text-sm">
      {feedback ? (
        <>
          <p className="flex items-baseline gap-1">
            <span className="text-4xl font-semibold tabular-nums text-foreground">{feedback.overall}</span>
            <span className="text-muted-foreground">/10</span>
          </p>
          {fluency ? <p className="text-sm text-muted-foreground">{fluencyLine(fluency)}</p> : null}
          <ul className="flex flex-col gap-3">
            {CRITERIA.map(({ id, label }) => {
              const criterion = feedback.criteria[id]
              return (
                <li key={id} className="flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium text-foreground">{label}</span>
                    <span className="tabular-nums text-muted-foreground">{criterion.score}/10</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted" aria-hidden>
                    <div className="h-full rounded-full bg-primary" style={{ width: `${criterion.score * 10}%` }} />
                  </div>
                  {criterion.comment ? (
                    <p lang="vi" className="text-muted-foreground">
                      {criterion.comment}
                    </p>
                  ) : null}
                </li>
              )
            })}
          </ul>
        </>
      ) : fluency ? (
        <p className="text-sm text-muted-foreground">{fluencyLine(fluency)}</p>
      ) : null}

      <section className="flex flex-col gap-1">
        <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">What you said</h4>
        <p className="leading-relaxed text-foreground">
          {attempt.transcript ? <Transcript text={attempt.transcript} unclear={attempt.unclear} /> : <em>Nothing was heard.</em>}
        </p>
      </section>

      {feedback && feedback.corrections.length > 0 ? (
        <section className="flex flex-col gap-2">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Corrections</h4>
          <ul className="flex flex-col gap-2">
            {feedback.corrections.map((correction, i) => (
              <li key={i} className="flex flex-col gap-0.5">
                <span className="text-destructive line-through">{correction.original}</span>
                <span className="font-medium text-foreground">
                  → <IpaUnderWords text={correction.corrected} after={<SpeakLine text={correction.corrected} />} />
                </span>
                <span lang="vi" className="text-muted-foreground">
                  {correction.why}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {feedback && feedback.used.length > 0 ? (
        <section className="flex flex-col gap-1.5">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Words you used</h4>
          <Chips words={feedback.used} tone="used" />
        </section>
      ) : null}
      {feedback && feedback.couldUse.length > 0 ? (
        <section className="flex flex-col gap-1.5">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Words you could use</h4>
          <Chips words={feedback.couldUse} tone="could" />
        </section>
      ) : null}

      {feedback?.better ? (
        <section className="flex flex-col gap-1 rounded-lg bg-primary/5 p-3">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-primary">A better answer</h4>
            <CopyButton text={feedback.better} label="Copy the better answer" />
          </div>
          <p className="leading-relaxed text-foreground">
            <IpaUnderWords text={feedback.better} after={<SpeakLine text={feedback.better} />} />
          </p>
          {tryAgain ? <div className="mt-1">{tryAgain}</div> : null}
        </section>
      ) : null}

      <p className="text-xs text-muted-foreground">
        Graded by {attempt.agentId} · transcribed by {attempt.transcriberId}
      </p>
    </div>
  )
}
