import { ModeFrame, ModePage, StartButton } from '@/components/ModePage'
import { Card } from '@/components/ui/card'
import { Segmented } from '@/components/ui/segmented'
import { SettingRow } from '@/components/ui/switch'
import { VERB_GROUPS, type VerbGroupId } from '@/resources/irregularVerbs'
import type { DrillLength } from '@/utils/drill/session'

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
      <ModePage
        title="Practice forms"
        subtitle="See a verb, type its past simple and past participle."
        onBack={onBack}
        backLabel="Irregular verbs"
      >
        <Card className="flex flex-col gap-4">
          <SettingRow stack label="Group" description={`${available} verbs`}>
            <Segmented label="Group" options={GROUPS} value={group} onChange={onGroupChange} />
          </SettingRow>
          <SettingRow label="Verbs">
            <Segmented label="Number of verbs" options={LENGTHS} value={length} onChange={onLengthChange} />
          </SettingRow>
          <p className="text-sm text-muted-foreground">Your answers reschedule the verbs in Flashcards for the Irregular Verbs set.</p>
          <StartButton onClick={onStart} disabled={available === 0}>
            Start
          </StartButton>
        </Card>
      </ModePage>
    </ModeFrame>
  )
}
