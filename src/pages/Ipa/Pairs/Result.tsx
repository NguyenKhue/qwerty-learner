import { ModeFrame } from '@/components/ModePage'
import ScrollCenter from '@/components/ScrollCenter'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { SOUND_CONTRASTS, type SoundPair } from '@/resources/soundPairs'
import { soundPairsHistoryAtom } from '@/store/soundPairs'
import { recordAnswers } from '@/utils/soundPairs/history'
import type { PairResult } from '@/utils/soundPairs/session'
import { useSetAtom } from 'jotai'
import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'

// Each child of a `.stagger` container enters one step after the previous one
const staggerStep = (i: number) => ({ '--i': i } as CSSProperties)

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
      <ScrollCenter className="max-w-2xl">
        <div className="stagger flex w-full flex-col items-center gap-6">
          <Card className="w-full space-y-2" style={staggerStep(0)}>
            <p className="text-sm text-muted-foreground">Sound pairs finished</p>
            <p className="num text-5xl font-semibold tracking-tight">
              {summary.correct} / {summary.total}
            </p>
          </Card>

          {summary.byContrast.length > 0 && (
            <Card className="w-full space-y-3" style={staggerStep(1)}>
              <p className="text-sm font-medium text-muted-foreground">By contrast</p>
              <ul className="space-y-2">
                {summary.byContrast.map((row) => (
                  <li key={row.contrast} className="flex items-center justify-between gap-4">
                    <span className="font-medium">{labelOf(row.contrast)}</span>
                    <span className="num text-sm text-muted-foreground">
                      {row.correct} / {row.total}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          {allCorrect && (
            <p className="font-medium text-accent" style={staggerStep(2)}>
              No mistakes. Well done!
            </p>
          )}

          <div className="flex flex-wrap justify-center gap-3" style={staggerStep(3)}>
            {hasMistakes && (
              <Button className="h-12 px-6 text-base shadow-2" onClick={onPracticeMistakes}>
                Practice mistakes
              </Button>
            )}
            <Button variant={hasMistakes ? 'outline' : 'default'} className="h-12 px-6 text-base shadow-2" onClick={onNewRound}>
              New round
            </Button>
            <Button variant="outline" className="h-12 px-6 text-base" onClick={onBack}>
              Back to chart
            </Button>
          </div>
        </div>
      </ScrollCenter>
    </ModeFrame>
  )
}
