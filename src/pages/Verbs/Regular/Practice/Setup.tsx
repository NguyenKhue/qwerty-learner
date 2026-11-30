import { ModeFrame, ModePage } from '@/components/ModePage'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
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
      <ModePage title="Practice regular verbs" subtitle="Type the past form, then pick how its -ed sounds." onBack={onBack}>
        <Card className="space-y-3 p-6">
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

        <Card className="space-y-5 p-6 text-sm">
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
          <Button className="h-12 w-full text-base shadow-2" onClick={onStart} disabled={loading || Boolean(error) || available === 0}>
            Start
          </Button>
        </Card>
      </ModePage>
    </ModeFrame>
  )
}
