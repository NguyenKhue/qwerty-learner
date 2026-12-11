import { ModeFrame, ModePage, StartButton } from '@/components/ModePage'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Segmented } from '@/components/ui/segmented'
import { SettingRow } from '@/components/ui/switch'
import { Link } from 'react-router-dom'

const LENGTHS: { value: number; label: string }[] = [
  { value: 10, label: '10' },
  { value: 20, label: '20' },
]

type Props = {
  name: string | undefined
  total: number
  drillable: number
  loading: boolean
  error: unknown
  length: number
  onLengthChange: (value: number) => void
  onStart: () => void
  onRetry: () => void
  onBack: () => void
}

export default function ReadSetup({ name, total, drillable, loading, error, length, onLengthChange, onStart, onRetry, onBack }: Props) {
  const ready = !loading && !error

  return (
    <ModeFrame>
      <ModePage title="Read IPA" subtitle="See how a word sounds, type the word." onBack={onBack} backLabel="IPA">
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
            <>
              <p className="font-medium">{name}</p>
              <p className="text-sm text-muted-foreground">
                {drillable.toLocaleString()} of {total.toLocaleString()} words have American IPA
              </p>
            </>
          )}
        </Card>

        <Card className="flex flex-col gap-4">
          <SettingRow label="Questions">
            <Segmented label="Number of questions" options={LENGTHS} value={length} onChange={onLengthChange} />
          </SettingRow>
          {ready &&
            (drillable < 4 ? (
              <p className="text-sm text-muted-foreground">
                This set has too few words with American IPA. Choose another set in the{' '}
                <Link to="/gallery" className="text-primary underline-offset-2 hover:underline">
                  Library
                </Link>
                .
              </p>
            ) : (
              <StartButton onClick={onStart}>Start</StartButton>
            ))}
        </Card>
      </ModePage>
    </ModeFrame>
  )
}
