import { ModeFrame } from '@/components/ModePage'
import { Button } from '@/components/ui/button'
import { NoMistakes, ResultActions, ResultPage, ResultSection, ResultSummary, step } from '@/components/ui/result'
import { recordAnswers } from '@/features/ipa/lib/history'
import type { PairResult } from '@/features/ipa/lib/session'
import { soundPairsHistoryAtom } from '@/features/ipa/model/soundPairs'
import { SOUND_CONTRASTS, type SoundPair } from '@/resources/soundPairs'
import { useSetAtom } from 'jotai'
import { useEffect, useRef } from 'react'

const labelOf = (id: string) => SOUND_CONTRASTS.find((contrast) => contrast.id === id)?.label ?? id

type Props = {
  summary: {
    total: number
    correct: number
    byContrast: Array<{ contrast: string; correct: number; total: number }>
    missed: SoundPair[]
  }
  results: PairResult[]
  onPracticeMistakes: () => void
  onNewRound: () => void
  onBack: () => void
}

export default function PairsResult({ summary, results, onPracticeMistakes, onNewRound, onBack }: Props) {
  // The round is recorded once, even if React mounts the effect twice in development
  const recorded = useRef(false)
  const setHistory = useSetAtom(soundPairsHistoryAtom)
  useEffect(() => {
    if (recorded.current) return
    recorded.current = true
    setHistory((history) =>
      recordAnswers(
        history,
        results.map((result) => ({ contrast: result.question.pair.contrast, correct: result.correct })),
      ),
    )
  }, [results, setHistory])

  const hasMistakes = summary.missed.length > 0
  const allCorrect = summary.total > 0 && !hasMistakes

  return (
    <ModeFrame>
      <ResultPage>
        <ResultSummary title="Sound pairs finished" score={`${summary.correct} / ${summary.total}`} style={step(0)} />

        {summary.byContrast.length > 0 && (
          <ResultSection title="By contrast" style={step(1)}>
            <ul className="divide-y divide-border">
              {summary.byContrast.map((row) => (
                <li key={row.contrast} className="flex items-center justify-between gap-4 py-2">
                  <span className="font-medium">{labelOf(row.contrast)}</span>
                  <span className="num text-sm text-muted-foreground">
                    {row.correct} / {row.total}
                  </span>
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
