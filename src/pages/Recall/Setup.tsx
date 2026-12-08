import { InlineLoading } from '@/components/Loading'
import { ModeFrame, ModePage } from '@/components/ModePage'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import type { QuizLength } from '@/utils/quiz/questions'
import type { RecallCounts } from '@/utils/recall/words'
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
            <Card className="space-y-4 p-5 text-sm sm:p-5">
              <div className="flex items-center justify-between gap-4">
                <span>Questions</span>
                <div className="flex gap-2" role="group" aria-label="Number of questions">
                  {LENGTHS.map((option) => (
                    <Button
                      key={String(option.value)}
                      className="h-11 min-w-[52px] px-4"
                      variant={length === option.value ? 'default' : 'outline'}
                      aria-pressed={length === option.value}
                      onClick={() => onLengthChange(option.value)}
                    >
                      {option.label}
                    </Button>
                  ))}
                </div>
              </div>
              <p className="text-muted-foreground">Due words come first, then other studied words.</p>
              <Button className="h-12 w-full text-base shadow-2" onClick={onStart}>
                Start recall
              </Button>
            </Card>
          </>
        )}
      </ModePage>
    </ModeFrame>
  )
}
