import { InlineLoading } from '@/components/Loading'
import { ModeFrame, ModePage, StartButton } from '@/components/ModePage'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Segmented } from '@/components/ui/segmented'
import { SettingRow } from '@/components/ui/switch'
import type { QuizLength } from '@/core/quiz/questions'
import type { RecallCounts } from '@/features/recall/lib/words'
import { Link } from 'react-router-dom'

type Props = {
  dictName: string
  /** null while the cards load */
  counts: RecallCounts | null
  length: QuizLength
  onLengthChange: (value: QuizLength) => void
  onStart: () => void
}

const LENGTHS: { value: QuizLength; label: string }[] = [
  { value: 10, label: '10' },
  { value: 20, label: '20' },
  { value: 'all', label: 'All' },
]

export default function RecallSetup({ dictName, counts, length, onLengthChange, onStart }: Props) {
  return (
    <ModeFrame>
      <ModePage title="Recall" subtitle={dictName}>
        {counts === null ? (
          <Card className="flex justify-center p-8">
            <InlineLoading />
          </Card>
        ) : counts.studied === 0 ? (
          <Card className="px-6 py-8 text-center">
            <h2 className="text-lg font-semibold">No studied words in this set yet</h2>
            <p className="mx-auto mb-5 mt-1.5 max-w-sm text-muted-foreground">
              Recall asks words you have already met. Study a few with Flashcards, then come back.
            </p>
            <Button asChild className="h-11 px-5">
              <Link to="/study">Open Flashcards</Link>
            </Button>
          </Card>
        ) : (
          <>
            <p className="-mt-2 max-w-[46ch] text-[15px]">
              See the meaning, type the word from memory. Only words you have studied are asked.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <Card className="px-4 py-3.5 sm:px-4 sm:py-3.5">
                <strong className="block text-2xl font-bold leading-tight text-primary">{counts.due}</strong>
                <span className="text-sm text-muted-foreground">due today</span>
              </Card>
              <Card className="px-4 py-3.5 sm:px-4 sm:py-3.5">
                <strong className="block text-2xl font-bold leading-tight">{counts.studied}</strong>
                <span className="text-sm text-muted-foreground">studied</span>
              </Card>
            </div>
            <Card className="flex flex-col gap-4">
              <SettingRow label="Questions">
                <Segmented label="Number of questions" options={LENGTHS} value={length} onChange={onLengthChange} />
              </SettingRow>
              <p className="text-sm text-muted-foreground">Due words come first, then other studied words.</p>
              <StartButton onClick={onStart}>Start recall</StartButton>
            </Card>
          </>
        )}
      </ModePage>
    </ModeFrame>
  )
}
