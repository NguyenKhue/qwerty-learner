import { ModeFrame, ModePage, StartButton } from '@/components/ModePage'
import { Card } from '@/components/ui/card'
import { Segmented } from '@/components/ui/segmented'
import { SettingRow } from '@/components/ui/switch'
import type { RegisterChoice } from '@/features/email/lib/pool'
import { EMAIL_SITUATIONS } from '@/resources/emailPhrases'
import type { DrillLength } from '@/utils/drill/session'

const LENGTHS: { value: DrillLength; label: string }[] = [
  { value: 10, label: '10' },
  { value: 20, label: '20' },
  { value: 'all', label: 'All' },
]

const REGISTERS: { value: RegisterChoice; label: string }[] = [
  { value: 'both', label: 'Both' },
  { value: 'formal', label: 'Formal' },
  { value: 'informal', label: 'Informal' },
]

type Props = {
  situation: string
  onSituationChange: (value: string) => void
  register: RegisterChoice
  onRegisterChange: (value: RegisterChoice) => void
  available: number
  length: DrillLength
  onLengthChange: (value: DrillLength) => void
  onStart: () => void
  onBack: () => void
}

export default function WriteSetup(props: Props) {
  const { situation, onSituationChange, register, onRegisterChange, available, length, onLengthChange, onStart, onBack } = props
  return (
    <ModeFrame>
      <ModePage
        title="Write phrases"
        subtitle="See what a phrase means and where it is used, then write it."
        onBack={onBack}
        backLabel="Email phrases"
      >
        <Card className="flex flex-col gap-4">
          <label className="flex flex-col gap-2">
            <span className="text-sm">Situation</span>
            <select
              value={situation}
              onChange={(event) => onSituationChange(event.target.value)}
              className="h-11 rounded-lg border border-border bg-card px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="all">All situations</option>
              {EMAIL_SITUATIONS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
          </label>
          <SettingRow label="Register">
            <Segmented label="Register" options={REGISTERS} value={register} onChange={onRegisterChange} />
          </SettingRow>
          <SettingRow label="Phrases">
            <Segmented label="Number of phrases" options={LENGTHS} value={length} onChange={onLengthChange} />
          </SettingRow>
          <p className="text-sm text-muted-foreground">
            {available === 0 ? 'No phrases match' : `${available} phrases`} · Your answers reschedule the phrases in Flashcards for the
            Email Phrases set.
          </p>
          <StartButton onClick={onStart} disabled={available === 0}>
            Start
          </StartButton>
        </Card>
      </ModePage>
    </ModeFrame>
  )
}
