import { ModeFrame } from '@/components/ModePage'
import ScrollCenter from '@/components/ScrollCenter'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { displayText } from '@/utils/email/markup'
import type { PhraseQuestion } from '@/utils/email/pool'
import type { CSSProperties } from 'react'

// Each child of a `.stagger` container enters one step after the previous one
const staggerStep = (i: number) => ({ '--i': i } as CSSProperties)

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
      <ScrollCenter className="max-w-2xl">
        <div className="stagger flex w-full flex-col items-center gap-6">
          <Card className="w-full space-y-2" style={staggerStep(0)}>
            <p className="text-sm text-muted-foreground">{title} finished</p>
            <p className="num text-5xl font-semibold tracking-tight">
              {summary.correct} / {summary.total}
            </p>
          </Card>

          {hasMistakes && (
            <Card className="w-full space-y-3" style={staggerStep(1)}>
              <p className="text-sm font-medium text-muted-foreground">Missed phrases</p>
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
            </Card>
          )}

          {failed.length > 0 && (
            <p role="status" className="text-sm text-destructive" style={staggerStep(2)}>
              Couldn&apos;t save the review of: {failed.join(' · ')}
            </p>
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
              Back to phrases
            </Button>
          </div>
        </div>
      </ScrollCenter>
    </ModeFrame>
  )
}
