import { ModeFrame, ModePage, StartButton } from '@/components/ModePage'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Segmented } from '@/components/ui/segmented'
import { SettingRow } from '@/components/ui/switch'
import { SOUND_CONTRASTS } from '@/resources/soundPairs'
import { accuracy } from '@/utils/soundPairs/history'
import type { PairHistory } from '@/utils/soundPairs/history'
import { cn } from '@/utils/ui'

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background'

const LENGTHS: { value: number; label: string }[] = [
  { value: 10, label: '10' },
  { value: 20, label: '20' },
]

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
      <ModePage title="Sound pairs" subtitle="Hear a word, pick which one it was." onBack={onBack} backLabel="IPA">
        <Card className="flex flex-col gap-4">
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

        <Card className="flex flex-col gap-4">
          <SettingRow label="Questions">
            <Segmented label="Number of questions" options={LENGTHS} value={length} onChange={onLengthChange} />
          </SettingRow>
          {contrasts.length === 0 ? (
            <p className="text-sm text-muted-foreground">Choose at least one contrast</p>
          ) : (
            <StartButton onClick={onStart}>Start</StartButton>
          )}
        </Card>
      </ModePage>
    </ModeFrame>
  )
}
