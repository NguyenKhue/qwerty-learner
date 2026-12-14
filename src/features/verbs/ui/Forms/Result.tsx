import { ModeFrame } from '@/components/ModePage'
import { Button } from '@/components/ui/button'
import { NoMistakes, ResultActions, ResultPage, ResultSection, ResultSummary, step } from '@/components/ui/result'
import { formsText } from '@/features/verbs/lib/forms'
import type { IrregularVerb } from '@/resources/irregularVerbs'

type Props = {
  summary: { total: number; correct: number; missed: IrregularVerb[] }
  /** Verbs whose review could not be saved. */
  failed: string[]
  onPracticeMistakes: () => void
  onNewRound: () => void
  onBack: () => void
}

export default function FormsResult({ summary, failed, onPracticeMistakes, onNewRound, onBack }: Props) {
  const hasMistakes = summary.missed.length > 0
  const allCorrect = summary.total > 0 && !hasMistakes

  return (
    <ModeFrame>
      <ResultPage>
        <ResultSummary title="Practice forms finished" score={`${summary.correct} / ${summary.total}`} style={step(0)} />

        {hasMistakes && (
          <ResultSection title="Missed verbs" style={step(1)}>
            <ul className="divide-y divide-border">
              {summary.missed.map((verb) => (
                <li key={verb.base} className="flex items-baseline justify-between gap-4 py-2">
                  <span className="font-medium">
                    {verb.base} – {formsText(verb.past)} – {formsText(verb.participle)}
                  </span>
                  <span lang="vi" className="text-sm text-muted-foreground">
                    {verb.meaning}
                  </span>
                </li>
              ))}
            </ul>
          </ResultSection>
        )}

        {failed.length > 0 && (
          <p role="status" className="text-sm text-destructive" style={step(2)}>
            Couldn&apos;t save the review of: {failed.join(', ')}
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
            Back to verbs
          </Button>
        </ResultActions>
      </ResultPage>
    </ModeFrame>
  )
}
