import { ModeFrame, ModePage, StartButton } from '@/components/ModePage'
import { Card } from '@/components/ui/card'
import { Segmented } from '@/components/ui/segmented'
import { SettingRow } from '@/components/ui/switch'
import type { SwitchDirection } from '@/features/email/lib/pool'
import type { DrillLength } from '@/utils/drill/session'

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
      <ModePage
        title="Switch register"
        subtitle="See a phrase, write the same thing more formally or more casually."
        onBack={onBack}
        backLabel="Email phrases"
      >
        <Card className="flex flex-col gap-4">
          <SettingRow label="Direction" stack>
            <Segmented label="Direction" options={DIRECTIONS} value={direction} onChange={onDirectionChange} />
          </SettingRow>
          <SettingRow label="Phrases">
            <Segmented label="Number of phrases" options={LENGTHS} value={length} onChange={onLengthChange} />
          </SettingRow>
          <p className="text-sm text-muted-foreground">
            {available} phrases · Your answers reschedule the phrases in Flashcards for the Email Phrases set.
          </p>
          <StartButton onClick={onStart} disabled={available === 0}>
            Start
          </StartButton>
        </Card>
      </ModePage>
    </ModeFrame>
  )
}
