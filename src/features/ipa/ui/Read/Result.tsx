import { ModeFrame } from '@/components/ModePage'
import { Button } from '@/components/ui/button'
import { NoMistakes, ResultActions, ResultPage, ResultSection, ResultSummary, step } from '@/components/ui/result'
import type { ReadItem } from '@/utils/readIpa/session'

type Props = {
  summary: { total: number; correct: number; missed: ReadItem[] }
  onPracticeMistakes: () => void
  onNewRound: () => void
  onBack: () => void
}

export default function ReadResult({ summary, onPracticeMistakes, onNewRound, onBack }: Props) {
  const hasMistakes = summary.missed.length > 0
  const allCorrect = summary.total > 0 && !hasMistakes

  return (
    <ModeFrame>
      <ResultPage>
        <ResultSummary title="Read IPA finished" score={`${summary.correct} / ${summary.total}`} style={step(0)} />

        {hasMistakes && (
          <ResultSection title="Missed words" style={step(1)}>
            <ul className="divide-y divide-border">
              {summary.missed.map((item) => (
                <li key={item.word.name} className="flex items-center justify-between gap-4 py-2">
                  <span className="font-medium">/{item.ipa}/</span>
                  <span className="text-sm text-muted-foreground">{item.word.name}</span>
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
            Back to chart
          </Button>
        </ResultActions>
      </ResultPage>
    </ModeFrame>
  )
}
