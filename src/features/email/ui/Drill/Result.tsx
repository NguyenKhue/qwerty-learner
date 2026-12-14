import { ModeFrame } from '@/components/ModePage'
import { Button } from '@/components/ui/button'
import { NoMistakes, ResultActions, ResultPage, ResultSection, ResultSummary, step } from '@/components/ui/result'
import { displayText } from '@/features/email/lib/markup'
import type { PhraseQuestion } from '@/features/email/lib/pool'

type Props = {
  title: string
  summary: { total: number; correct: number; missed: PhraseQuestion[] }
  /** Cards whose review could not be saved. */
  failed: string[]
  onPracticeMistakes: () => void
  onNewRound: () => void
  onBack: () => void
}

export default function PhraseResult({ title, summary, failed, onPracticeMistakes, onNewRound, onBack }: Props) {
  const hasMistakes = summary.missed.length > 0
  const allCorrect = summary.total > 0 && !hasMistakes

  return (
    <ModeFrame>
      <ResultPage>
        <ResultSummary title={`${title} finished`} score={`${summary.correct} / ${summary.total}`} style={step(0)} />

        {hasMistakes && (
          <ResultSection title="Missed phrases" style={step(1)}>
            <ul className="space-y-3">
              {summary.missed.map(({ phrase }) => (
                <li key={phrase.id}>
                  <p className="font-medium">{displayText(phrase.text)}</p>
                  <p lang="vi" className="text-sm text-muted-foreground">
                    {phrase.vi}
                  </p>
                </li>
              ))}
            </ul>
          </ResultSection>
        )}

        {failed.length > 0 && (
          <p role="status" className="text-sm text-destructive" style={step(2)}>
            Couldn&apos;t save the review of: {failed.join(' · ')}
          </p>
        )}

        {allCorrect && <NoMistakes style={step(2)} />}

        <ResultActions style={step(3)}>
          {hasMistakes && (
            <Button size="lg" onClick={onPracticeMistakes}>
              Practice mistakes
            </Button>
          )}
          <Button size="lg" variant={hasMistakes ? 'outline' : 'default'} onClick={onNewRound}>
            New round
          </Button>
          <Button size="lg" variant="outline" onClick={onBack}>
            Back to phrases
          </Button>
        </ResultActions>
      </ResultPage>
    </ModeFrame>
  )
}
