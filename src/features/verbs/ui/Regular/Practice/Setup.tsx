import { ModeFrame, ModePage, StartButton } from '@/components/ModePage'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Segmented } from '@/components/ui/segmented'
import { SettingRow } from '@/components/ui/switch'
import type { DrillLength } from '@/utils/drill/session'

const LENGTHS: { value: DrillLength; label: string }[] = [
  { value: 10, label: '10' },
  { value: 20, label: '20' },
  { value: 'all', label: 'All' },
]

type Props = {
  available: number
  loading: boolean
  error: unknown
  length: DrillLength
  onLengthChange: (value: DrillLength) => void
  onStart: () => void
  onRetry: () => void
  onBack: () => void
}

export default function RegularSetup({ available, loading, error, length, onLengthChange, onStart, onRetry, onBack }: Props) {
  return (
    <ModeFrame>
      <ModePage
        title="Practice regular verbs"
        subtitle="Type the past form, then pick how its -ed sounds."
        onBack={onBack}
        backLabel="Regular verbs"
      >
        <Card className="flex flex-col gap-4">
          {error ? (
            <>
              <p className="text-sm text-destructive">Couldn&apos;t load the pronunciations.</p>
              <Button variant="outline" className="h-11" onClick={onRetry}>
                Retry
              </Button>
            </>
          ) : loading ? (
            <p className="text-sm text-muted-foreground">Loading…</p>
          ) : (
            <p className="text-sm text-muted-foreground">
              {available} verbs that are easy to get wrong: a spelling change, or an -ed that sounds /t/ or /ɪd/
            </p>
          )}
        </Card>

        <Card className="flex flex-col gap-4">
          <SettingRow label="Verbs">
            <Segmented label="Number of verbs" options={LENGTHS} value={length} onChange={onLengthChange} />
          </SettingRow>
          <StartButton onClick={onStart} disabled={loading || Boolean(error) || available === 0}>
            Start
          </StartButton>
        </Card>
      </ModePage>
    </ModeFrame>
  )
}
