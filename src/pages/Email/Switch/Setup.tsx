import { ModeFrame, ModePage } from '@/components/ModePage'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import type { DrillLength } from '@/utils/drill/session'
import type { SwitchDirection } from '@/utils/email/pool'

const LENGTHS: { value: DrillLength; label: string }[] = [
  { value: 10, label: '10' },
  { value: 20, label: '20' },
  { value: 'all', label: 'All' },
]

const DIRECTIONS: { value: SwitchDirection; label: string }[] = [
  { value: 'to-informal', label: 'Formal → Informal' },
  { value: 'to-formal', label: 'Informal → Formal' },
  { value: 'both', label: 'Both' },
]

type Props = {
  direction: SwitchDirection
  onDirectionChange: (value: SwitchDirection) => void
  available: number
  length: DrillLength
  onLengthChange: (value: DrillLength) => void
  onStart: () => void
  onBack: () => void
}

export default function SwitchSetup({ direction, onDirectionChange, available, length, onLengthChange, onStart, onBack }: Props) {
  return (
    <ModeFrame>
      <ModePage title="Switch register" subtitle="See a phrase, write the same thing more formally or more casually." onBack={onBack}>
        <Card className="space-y-5 p-6 text-sm">
          <div className="space-y-2">
            <span>Direction</span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Direction">
              {DIRECTIONS.map((option) => (
                <Button
                  key={option.value}
                  className="h-11 min-w-[44px] px-4"
                  variant={direction === option.value ? 'default' : 'outline'}
                  aria-pressed={direction === option.value}
                  onClick={() => onDirectionChange(option.value)}
                >
                  {option.label}
                </Button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span>Phrases</span>
            <div className="flex gap-2" role="group" aria-label="Number of phrases">
              {LENGTHS.map((option) => (
                <Button
                  key={option.value}
                  className="h-11 min-w-[44px] px-4"
                  variant={length === option.value ? 'default' : 'outline'}
                  aria-pressed={length === option.value}
                  onClick={() => onLengthChange(option.value)}
                >
                  {option.label}
                </Button>
              ))}
            </div>
          </div>
          <p className="text-muted-foreground">
            {available} phrases · Your answers reschedule the phrases in Flashcards for the Email Phrases set.
          </p>
          <Button className="h-12 w-full text-base shadow-2" onClick={onStart} disabled={available === 0}>
            Start
          </Button>
        </Card>
      </ModePage>
    </ModeFrame>
  )
}
