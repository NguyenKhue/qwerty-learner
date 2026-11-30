import { ModeFrame, ModePage } from '@/components/ModePage'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Link } from 'react-router-dom'

const LENGTHS = [10, 20] as const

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
      <ModePage title="Read IPA" subtitle="See how a word sounds, type the word." onBack={onBack}>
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
            <>
              <p className="font-medium">{name}</p>
              <p className="text-sm text-muted-foreground">
                {drillable.toLocaleString()} of {total.toLocaleString()} words have American IPA
              </p>
            </>
          )}
        </Card>

        <Card className="space-y-5 p-6 text-sm">
          <div className="flex items-center justify-between gap-4">
            <span>Questions</span>
            <div className="flex gap-2" role="group" aria-label="Number of questions">
              {LENGTHS.map((option) => (
                <Button
                  key={option}
                  className="h-11 min-w-[44px] px-4"
                  variant={length === option ? 'default' : 'outline'}
                  aria-pressed={length === option}
                  onClick={() => onLengthChange(option)}
                >
                  {option}
                </Button>
              ))}
            </div>
          </div>
          {ready &&
            (drillable < 4 ? (
              <p className="text-muted-foreground">
                This set has too few words with American IPA. Choose another set in the{' '}
                <Link to="/gallery" className="text-primary underline-offset-2 hover:underline">
                  Library
                </Link>
                .
              </p>
            ) : (
              <Button className="h-12 w-full text-base shadow-2" onClick={onStart}>
                Start
              </Button>
            ))}
        </Card>
      </ModePage>
    </ModeFrame>
  )
}
