import { ModeFrame } from '@/components/ModePage'
import ScrollCenter from '@/components/ScrollCenter'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import type { IrregularVerb } from '@/resources/irregularVerbs'
import { formsText } from '@/utils/verbs/forms'
import type { CSSProperties } from 'react'

// Each child of a `.stagger` container enters one step after the previous one
const staggerStep = (i: number) => ({ '--i': i } as CSSProperties)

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
      <ScrollCenter className="max-w-2xl">
        <div className="stagger flex w-full flex-col items-center gap-6">
          <Card className="w-full space-y-2" style={staggerStep(0)}>
            <p className="text-sm text-muted-foreground">Practice forms finished</p>
            <p className="num text-5xl font-semibold tracking-tight">
              {summary.correct} / {summary.total}
            </p>
          </Card>

          {hasMistakes && (
            <Card className="w-full space-y-3" style={staggerStep(1)}>
              <p className="text-sm font-medium text-muted-foreground">Missed verbs</p>
              <ul className="space-y-2">
                {summary.missed.map((verb) => (
                  <li key={verb.base} className="flex items-baseline justify-between gap-4">
                    <span className="font-medium">
                      {verb.base} – {formsText(verb.past)} – {formsText(verb.participle)}
                    </span>
                    <span lang="vi" className="text-sm text-muted-foreground">
                      {verb.meaning}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          {failed.length > 0 && (
            <p role="status" className="text-sm text-destructive" style={staggerStep(2)}>
              Couldn&apos;t save the review of: {failed.join(', ')}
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
              Back to verbs
            </Button>
          </div>
        </div>
      </ScrollCenter>
    </ModeFrame>
  )
}
