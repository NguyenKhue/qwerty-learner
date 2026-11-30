import { ModeFrame, ModePage } from '@/components/ModePage'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { EMAIL_SITUATIONS } from '@/resources/emailPhrases'
import type { DrillLength } from '@/utils/drill/session'
import type { RegisterChoice } from '@/utils/email/pool'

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
      <ModePage title="Write phrases" subtitle="See what a phrase means and where it is used, then write it." onBack={onBack}>
        <Card className="space-y-5 p-6 text-sm">
          <label className="flex flex-col gap-2">
            <span>Situation</span>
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
          <div className="flex items-center justify-between gap-4">
            <span>Register</span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Register">
              {REGISTERS.map((option) => (
                <Button
                  key={option.value}
                  className="h-11 min-w-[44px] px-4"
                  variant={register === option.value ? 'default' : 'outline'}
                  aria-pressed={register === option.value}
                  onClick={() => onRegisterChange(option.value)}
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
            {available === 0 ? 'No phrases match' : `${available} phrases`} · Your answers reschedule the phrases in Flashcards for the
            Email Phrases set.
          </p>
          <Button className="h-12 w-full text-base shadow-2" onClick={onStart} disabled={available === 0}>
            Start
          </Button>
        </Card>
      </ModePage>
    </ModeFrame>
  )
}
