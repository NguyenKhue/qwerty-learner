import { ModeFrame, ModePage, StartButton } from '@/components/ModePage'
import SetProgress from '@/components/SetProgress'
import { Card } from '@/components/ui/card'
import { Segmented } from '@/components/ui/segmented'
import { SettingRow, Switch } from '@/components/ui/switch'
import type { ProgressSummary } from '@/utils/progress/status'
import type { QuizDirection, QuizLength } from '@/utils/quiz/questions'

type Props = {
  dictName: string
  available: boolean
  distinctMeanings: number
  length: QuizLength
  onLengthChange: (value: QuizLength) => void
  direction: QuizDirection
  onDirectionChange: (value: QuizDirection) => void
  studiedOnly: boolean
  onStudiedOnlyChange: (value: boolean) => void
  /** Askable words of the set that have a card; null while the cards load. */
  studiedCount: number | null
  onStart: () => void
  progress?: ProgressSummary | null
}

const LENGTHS: { value: QuizLength; label: string }[] = [
  { value: 10, label: '10' },
  { value: 20, label: '20' },
  { value: 'all', label: 'All' },
]

export default function QuizSetup({
  dictName,
  available,
  distinctMeanings,
  length,
  onLengthChange,
  direction,
  onDirectionChange,
  studiedOnly,
  onStudiedOnlyChange,
  studiedCount,
  onStart,
  progress,
}: Props) {
  const noStudied = studiedOnly && studiedCount === 0
  const canStart = !studiedOnly || (studiedCount ?? 0) > 0
  return (
    <ModeFrame>
      <ModePage title="Quiz" subtitle={dictName}>
        {!available ? (
          <Card className="text-sm text-muted-foreground">
            This set cannot be quizzed yet: it needs at least 4 words with different meanings (found {distinctMeanings}).
          </Card>
        ) : (
          <Card className="flex flex-col gap-4">
            <SettingRow label="Questions">
              <Segmented label="Number of questions" options={LENGTHS} value={length} onChange={onLengthChange} />
            </SettingRow>
            <SettingRow label="Show the meaning first" description="Pick the word that matches the meaning.">
              <Switch
                checked={direction === 'meaning-to-word'}
                onCheckedChange={(checked) => onDirectionChange(checked ? 'meaning-to-word' : 'word-to-meaning')}
              />
            </SettingRow>
            <SettingRow
              label={
                <>
                  Only words I&apos;ve studied
                  {studiedCount !== null && <span className="num font-normal text-muted-foreground"> ({studiedCount})</span>}
                </>
              }
              description={noStudied ? 'No studied words in this set yet: study some with Flashcards first.' : undefined}
            >
              <Switch checked={studiedOnly} onCheckedChange={onStudiedOnlyChange} />
            </SettingRow>
            <StartButton className="mt-2" onClick={onStart} disabled={!canStart}>
              Start quiz
            </StartButton>
          </Card>
        )}
        {progress && (
          <Card>
            <SetProgress summary={progress} />
          </Card>
        )}
      </ModePage>
    </ModeFrame>
  )
}
