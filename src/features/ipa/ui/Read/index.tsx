import ReadResult from './Result'
import ReadRun from './Run'
import ReadSetup from './Setup'
import { InlineLoading } from '@/components/Loading'
import { ModeFrame, PageMessage } from '@/components/ModePage'
import { useCmudictIpa } from '@/hooks/useCmudictIpa'
import { useCurrentDictId } from '@/hooks/useCurrentDictId'
import { useDictionaryWords } from '@/hooks/useDictionaryWords'
import { buildReadRound, drillableItems, readSummary } from '@/utils/readIpa/session'
import type { ReadItem, ReadSession } from '@/utils/readIpa/session'
import { useCallback, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

type Stage = 'setup' | 'run' | 'result'

// Keyed by id so moving between two sets in place starts from a clean state
export default function ReadIpaRoute() {
  const id = useCurrentDictId()
  if (id === null) return <InlineLoading />
  return <ReadIpa key={id} id={id} />
}

function ReadIpa({ id }: { id: string }) {
  const navigate = useNavigate()
  const { dict: dictionary, words, error: wordsError } = useDictionaryWords(id)
  const { dict, error, retry } = useCmudictIpa()

  const [length, setLength] = useState(10)
  const [stage, setStage] = useState<Stage>('setup')
  const [items, setItems] = useState<ReadItem[]>([])
  // Bumped on every start so Run remounts with a fresh session
  const [round, setRound] = useState(0)
  const [finished, setFinished] = useState<ReadSession | null>(null)

  const drillable = useMemo(() => (words && dict ? drillableItems(words, dict) : []), [words, dict])
  const loading = !dict || !words

  const start = useCallback(
    (source?: ReadItem[], count?: number) => {
      const list = source ?? drillable
      if (list.length === 0) return
      setRound((current) => current + 1)
      setItems(buildReadRound(list, count ?? length))
      setFinished(null)
      setStage('run')
    },
    [drillable, length],
  )

  const finish = useCallback((session: ReadSession) => {
    setFinished(session)
    setStage('result')
  }, [])

  if (wordsError && !words) {
    return (
      <ModeFrame>
        <PageMessage text="Could not load the words of this set." tone="error" />
      </ModeFrame>
    )
  }

  if (stage === 'run' && dict) {
    return <ReadRun key={round} items={items} dict={dict} onFinish={finish} onExit={() => setStage('setup')} />
  }

  if (stage === 'result' && finished) {
    const summary = readSummary(finished)
    return (
      <ReadResult
        summary={summary}
        onPracticeMistakes={() => start(summary.missed, summary.missed.length)}
        onNewRound={() => start()}
        onBack={() => navigate('/ipa')}
      />
    )
  }

  return (
    <ReadSetup
      name={dictionary?.name}
      total={words?.length ?? 0}
      drillable={drillable.length}
      loading={loading}
      error={error}
      length={length}
      onLengthChange={setLength}
      onStart={() => start()}
      onRetry={retry}
      onBack={() => navigate('/ipa')}
    />
  )
}
