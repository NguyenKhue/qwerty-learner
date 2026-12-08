import RecallRun from './RecallRun'
import RecallResult from './Result'
import RecallSetup from './Setup'
import { InlineLoading } from '@/components/Loading'
import { ModeFrame, PageMessage } from '@/components/ModePage'
import { useCardProgress } from '@/hooks/useCardProgress'
import { useCurrentDictId } from '@/hooks/useCurrentDictId'
import { useDictionaryWords } from '@/hooks/useDictionaryWords'
import { recallLengthAtom } from '@/store/recall'
import type { Word } from '@/typings'
import type { ICardProgress } from '@/utils/db/record'
import { sanitizeQuizLength } from '@/utils/quiz/questions'
import type { RecallSession } from '@/utils/recall/session'
import { recallSummary } from '@/utils/recall/session'
import { pickRecallWords, recallCounts } from '@/utils/recall/words'
import { useAtom } from 'jotai'
import { useCallback, useMemo, useState } from 'react'

// Keyed by id so moving between two sets in place starts from a clean state
export default function RecallRoute() {
  const id = useCurrentDictId()
  if (id === null) return <InlineLoading />
  return <Recall key={id} id={id} />
}

function Recall({ id }: { id: string }) {
  const { dict, words, error } = useDictionaryWords(id)
  const cards = useCardProgress(id)
  const [lengthStored, setLength] = useAtom(recallLengthAtom)
  const length = sanitizeQuizLength(lengthStored)

  // The words of the current run and the cards when it started; null on the setup screen
  const [run, setRun] = useState<{ words: Word[]; cards: ICardProgress[] } | null>(null)
  // Bumped on every start so the run remounts with a fresh session
  const [round, setRound] = useState(0)
  // The last finished run; null while setting up or running
  const [result, setResult] = useState<{ summary: ReturnType<typeof recallSummary>; failedWords: string[] } | null>(null)

  const counts = useMemo(() => (words && cards ? recallCounts(words, cards, Date.now()) : null), [words, cards])

  const start = useCallback(() => {
    if (!words || !cards) return
    const picked = pickRecallWords({ words, cards, now: Date.now(), length })
    if (picked.length === 0) return
    setRound((r) => r + 1)
    setResult(null)
    setRun({ words: picked, cards })
  }, [words, cards, length])

  const finish = useCallback((session: RecallSession, failedWords: string[]) => {
    setResult({ summary: recallSummary(session), failedWords })
    setRun(null)
  }, [])

  const exit = useCallback(() => setRun(null), [])

  const practiseMissed = useCallback(() => {
    if (!result || result.summary.missed.length === 0) return
    setRound((r) => r + 1)
    setRun({ words: result.summary.missed.map((missed) => missed.word), cards: cards ?? [] })
    setResult(null)
  }, [result, cards])

  const message = (text: string, tone: 'muted' | 'error' = 'muted') => (
    <ModeFrame>
      <PageMessage text={text} tone={tone} />
    </ModeFrame>
  )

  if (!dict) return message('Loading…')
  if (error && !words) return message('Could not load the words of this set.', 'error')
  if (!words) return message('Loading…')

  if (run) {
    return <RecallRun key={round} dictId={id} words={run.words} cards={run.cards} onFinish={finish} onExit={exit} />
  }

  if (result) {
    return <RecallResult summary={result.summary} failedWords={result.failedWords} onPractiseMissed={practiseMissed} onNewRound={start} />
  }

  return <RecallSetup dictName={dict.name} counts={counts} length={length} onLengthChange={setLength} onStart={start} />
}
