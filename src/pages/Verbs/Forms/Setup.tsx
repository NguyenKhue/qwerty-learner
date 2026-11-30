import { ModeFrame, ModePage } from '@/components/ModePage'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { VERB_GROUPS, type VerbGroupId } from '@/resources/irregularVerbs'
import type { DrillLength } from '@/utils/verbs/session'

const LENGTHS: { value: DrillLength; label: string }[] = [
  { value: 10, label: '10' },
  { value: 20, label: '20' },
  { value: 'all', label: 'All' },
]

const GROUPS: { value: VerbGroupId | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  ...VERB_GROUPS.map((group) => ({ value: group.id, label: group.name })),
]

type Props = {
  group: VerbGroupId | 'all'
  onGroupChange: (value: VerbGroupId | 'all') => void
  available: number
  length: DrillLength
  onLengthChange: (value: DrillLength) => void
  onStart: () => void
  onBack: () => void
}

export default function FormsSetup({ group, onGroupChange, available, length, onLengthChange, onStart, onBack }: Props) {
  return (
    <ModeFrame>
      <ModePage title="Practice forms" subtitle="See a verb, type its past simple and past participle." onBack={onBack}>
        <Card className="space-y-5 p-6 text-sm">
          <div className="space-y-2">
            <span>Group</span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Group">
              {GROUPS.map((option) => (
                <Button
                  key={option.value}
                  className="h-11 min-w-[44px] px-4"
                  variant={group === option.value ? 'default' : 'outline'}
                  aria-pressed={group === option.value}
                  onClick={() => onGroupChange(option.value)}
                >
                  {option.label}
                </Button>
              ))}
            </div>
            <p className="text-muted-foreground">{available} verbs</p>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span>Verbs</span>
            <div className="flex gap-2" role="group" aria-label="Number of verbs">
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
          <p className="text-muted-foreground">Your answers reschedule the verbs in Flashcards for the Irregular Verbs set.</p>
          <Button className="h-12 w-full text-base shadow-2" onClick={onStart} disabled={available === 0}>
            Start
          </Button>
        </Card>
      </ModePage>
    </ModeFrame>
  )
}
