import { ModeFrame } from '@/components/ModePage'
import { Button } from '@/components/ui/button'
import { NoMistakes, ResultActions, ResultPage, ResultSection, ResultSummary, step } from '@/components/ui/result'
import type { SentenceResult, SentenceSummary } from '@/utils/sentences/session'

/** The typing time as `m:ss`. */
function formatTime(ms: number): string {
  const totalSeconds = Math.round(ms / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

/** Mistakes of one result: wrong keys, plus one for a peek. */
function mistakesOf(result: SentenceResult): number {
  return result.wrong + (result.peeked ? 1 : 0)
}

type Props = {
  summary: SentenceSummary
  canPractiseMistakes: boolean
  onPractiseMistakes: () => void
  onTryAgain: () => void
  onBack: () => void
}

export default function SentencesResult({ summary, canPractiseMistakes, onPractiseMistakes, onTryAgain, onBack }: Props) {
  const stats = [
    { label: 'Speed', value: `${Math.round(summary.wpm)} WPM` },
    { label: 'Accuracy', value: `${Math.round(summary.accuracy * 100)}%` },
    { label: 'Time', value: formatTime(summary.ms) },
    { label: 'Completed', value: String(summary.completed) },
  ]

  return (
    <ModeFrame>
      <ResultPage>
        <ResultSummary title="Sentences finished" stats={stats} style={step(0)} />

        {summary.missed.length > 0 ? (
          <ResultSection title="Sentences to review" style={step(1)}>
            <ul className="space-y-3">
              {summary.missed.map((result, index) => (
                <li key={index} className="space-y-0.5">
                  <p className="font-medium">
                    {result.item.text}{' '}
                    <span className="num text-sm text-muted-foreground">
                      {mistakesOf(result)} {mistakesOf(result) === 1 ? 'mistake' : 'mistakes'}
                    </span>
                  </p>
                  {result.item.trans && <p className="text-sm text-muted-foreground">{result.item.trans}</p>}
                </li>
              ))}
            </ul>
            {summary.missedMore > 0 && <p className="text-sm text-muted-foreground">and {summary.missedMore} more</p>}
          </ResultSection>
        ) : (
          <NoMistakes style={step(1)} />
        )}

        <ResultActions style={step(2)}>
          {canPractiseMistakes && (
            <Button size="lg" onClick={onPractiseMistakes}>
              Practise mistakes
            </Button>
          )}
          <Button size="lg" variant={canPractiseMistakes ? 'outline' : 'default'} onClick={onTryAgain}>
            Try again
          </Button>
          <Button size="lg" variant="outline" onClick={onBack}>
            Back to setup
          </Button>
        </ResultActions>
      </ResultPage>
    </ModeFrame>
  )
}
