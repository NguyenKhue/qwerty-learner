import { ModeFrame } from '@/components/ModePage'
import ScrollCenter from '@/components/ScrollCenter'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { describeSaveFailures } from '@/utils/quiz/failures'
import { transList } from '@/utils/quiz/questions'
import type { recallSummary } from '@/utils/recall/session'
import type { CSSProperties } from 'react'
import { useHotkeys } from 'react-hotkeys-hook'

const step = (i: number) => ({ '--i': i } as CSSProperties)

/** The first meaning without its part-of-speech tag, for a one-line reminder. */
const firstMeaning = (meanings: string[]) => (meanings[0] ?? '').replace(/^[A-Za-z]{1,6}\.\s*/, '')

export default function RecallResult({
  summary,
  failedWords,
  onPractiseMissed,
  onNewRound,
}: {
  summary: ReturnType<typeof recallSummary>
  failedWords: string[]
  onPractiseMissed: () => void
  onNewRound: () => void
}) {
  const missed = summary.missed
  const failure = describeSaveFailures(failedWords)
  const primary = missed.length > 0 ? onPractiseMissed : onNewRound
  useHotkeys('enter', (e) => !e.repeat && primary(), { preventDefault: true }, [primary])

  return (
    <ModeFrame>
      <ScrollCenter className="max-w-[520px]">
        <div className="stagger flex w-full flex-col">
          <div className="mb-[22px] mt-2 text-center" style={step(0)}>
            <h2 className="num m-0 text-2xl font-bold">
              {summary.correct} of {summary.total} recalled
            </h2>
            <p className="m-0 mt-1 text-muted-foreground">
              {missed.length === 0
                ? 'Every word recalled.'
                : `The ${missed.length === 1 ? 'word' : `${missed.length} words`} you missed ${
                    missed.length === 1 ? 'is' : 'are'
                  } back in your Flashcards reviews.`}
            </p>
            {summary.total > 0 && (
              <div className="mx-auto mt-3.5 flex h-2 max-w-[320px] gap-[3px] overflow-hidden rounded-full" aria-hidden>
                {summary.correct > 0 && <span className="bg-accent" style={{ flex: summary.correct }} />}
                {missed.length > 0 && <span className="bg-destructive" style={{ flex: missed.length }} />}
              </div>
            )}
          </div>

          {missed.length > 0 && (
            <div style={step(1)}>
              <p className="mb-2 ml-0.5 text-sm text-muted-foreground">Missed</p>
              <Card className="p-0 sm:p-0">
                <ul className="m-0 list-none py-1">
                  {missed.map((result, index) => (
                    <li
                      key={`${result.word.name}-${index}`}
                      className="grid grid-cols-[1fr_auto] items-center gap-3 border-t border-border px-[18px] py-[11px] first:border-t-0"
                    >
                      <div className="min-w-0">
                        <div className="text-[15px] font-semibold">{result.word.name}</div>
                        <div className="truncate text-sm text-muted-foreground">{firstMeaning(transList(result.word))}</div>
                      </div>
                      <span className="text-right text-xs">
                        {result.typed.trim() ? <span className="text-destructive">{result.typed}</span> : null}
                        {result.hinted && <span className="block text-muted-foreground">hint</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          )}

          {failure && (
            <p role="alert" className="mt-4 text-sm text-destructive" style={step(2)}>
              {failure}
            </p>
          )}

          <div className={`mt-[18px] grid gap-2.5 ${missed.length > 0 ? 'grid-cols-2' : 'grid-cols-1'}`} style={step(3)}>
            {missed.length > 0 && (
              <Button className="h-11 shadow-2" onClick={onPractiseMissed}>
                Practise the {missed.length === 1 ? 'missed word' : `${missed.length} missed`}
              </Button>
            )}
            <Button variant={missed.length > 0 ? 'outline' : 'default'} className="h-11" onClick={onNewRound}>
              New round
            </Button>
          </div>
        </div>
      </ScrollCenter>
    </ModeFrame>
  )
}
