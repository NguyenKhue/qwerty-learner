import { ModeFrame } from '@/components/ModePage'
import { Button } from '@/components/ui/button'
import { NoMistakes, ResultActions, ResultPage, ResultSection, ResultSummary, step } from '@/components/ui/result'
import { type RegularItem, pastIpa } from '@/features/verbs/lib/regular'

type Props = {
  summary: { total: number; correct: number; missed: RegularItem[] }
  onPracticeMistakes: () => void
  onNewRound: () => void
  onBack: () => void
}

export default function RegularResult({ summary, onPracticeMistakes, onNewRound, onBack }: Props) {
  const hasMistakes = summary.missed.length > 0
  const allCorrect = summary.total > 0 && !hasMistakes

  return (
    <ModeFrame>
      <ResultPage>
        <ResultSummary title="Regular verbs finished" score={`${summary.correct} / ${summary.total}`} style={step(0)} />

        {hasMistakes && (
          <ResultSection title="Missed verbs" style={step(1)}>
            <ul className="divide-y divide-border">
              {summary.missed.map((item) => (
                <li key={item.verb.base} className="flex items-baseline justify-between gap-4 py-2">
                  <span className="font-medium">
                    {item.verb.base} → {item.verb.past}
                  </span>
                  <span className="text-sm text-muted-foreground">/{pastIpa(item)}/</span>
                </li>
              ))}
            </ul>
          </ResultSection>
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
            Back to rules
          </Button>
        </ResultActions>
      </ResultPage>
    </ModeFrame>
  )
}
