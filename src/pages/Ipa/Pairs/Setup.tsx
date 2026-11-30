import { ModeFrame, ModePage } from '@/components/ModePage'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { SOUND_CONTRASTS } from '@/resources/soundPairs'
import { accuracy } from '@/utils/soundPairs/history'
import type { PairHistory } from '@/utils/soundPairs/history'
import { cn } from '@/utils/ui'

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background'

const LENGTHS = [10, 20] as const

type Props = {
  contrasts: string[]
  history: PairHistory
  length: number
  onToggleContrast: (id: string) => void
  onSelectAll: () => void
  onSelectNone: () => void
  onLengthChange: (value: number) => void
  onStart: () => void
  onBack: () => void
}

export default function PairsSetup({
  contrasts,
  history,
  length,
  onToggleContrast,
  onSelectAll,
  onSelectNone,
  onLengthChange,
  onStart,
  onBack,
}: Props) {
  return (
    <ModeFrame>
      <ModePage title="Sound pairs" subtitle="Hear a word, pick which one it was." onBack={onBack}>
        <Card className="space-y-4 p-6">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium">Contrasts</p>
            <div className="flex gap-1">
              <Button variant="ghost" size="sm" className="h-11 px-3" onClick={onSelectAll}>
                All
              </Button>
              <Button variant="ghost" size="sm" className="h-11 px-3" onClick={onSelectNone}>
                None
              </Button>
            </div>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Contrasts">
            {SOUND_CONTRASTS.map((contrast) => {
              const selected = contrasts.includes(contrast.id)
              const recent = accuracy(history, contrast.id)
              return (
                <button
                  key={contrast.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onToggleContrast(contrast.id)}
                  className={cn(
                    'flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors duration-fast',
                    selected
                      ? 'border-primary bg-primary/10 text-foreground'
                      : 'border-border bg-card text-muted-foreground hover:bg-muted',
                    focusRing,
                  )}
                >
                  <span>{contrast.label}</span>
                  <span className={cn('num text-xs', recent !== null && recent < 70 ? 'text-destructive' : 'text-muted-foreground')}>
                    {recent === null ? '—' : `${recent}%`}
                  </span>
                </button>
              )
            })}
          </div>
        </Card>

        <Card className="space-y-5 p-6 text-sm">
          <div className="flex items-center justify-between gap-4">
            <span>Questions</span>
            <div className="flex gap-2" role="group" aria-label="Number of questions">
              {LENGTHS.map((option) => (
                <Button
                  key={option}
                  className="h-11 min-w-[44px] px-4"
                  variant={length === option ? 'default' : 'outline'}
                  aria-pressed={length === option}
                  onClick={() => onLengthChange(option)}
                >
                  {option}
                </Button>
              ))}
            </div>
          </div>
          {contrasts.length === 0 ? (
            <p className="text-muted-foreground">Choose at least one contrast</p>
          ) : (
            <Button className="h-12 w-full text-base shadow-2" onClick={onStart}>
              Start
            </Button>
          )}
        </Card>
      </ModePage>
    </ModeFrame>
  )
}
