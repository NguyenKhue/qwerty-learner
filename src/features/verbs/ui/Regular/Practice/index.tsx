import RegularResult from './Result'
import RegularRun, { type RegularSession } from './Run'
import RegularSetup from './Setup'
import { type RegularItem, trickyRegularItems } from '@/features/verbs/lib/regular'
import { useCmudictIpa } from '@/hooks/useCmudictIpa'
import { REGULAR_VERBS } from '@/resources/regularVerbs'
import { type DrillLength, buildRound, drillSummary } from '@/utils/drill/session'
import { useCallback, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

type Stage = 'setup' | 'run' | 'result'

export default function RegularPracticePage() {
  const navigate = useNavigate()
  const { dict, error, retry } = useCmudictIpa()
  const [length, setLength] = useState<DrillLength>(10)
  const [stage, setStage] = useState<Stage>('setup')
  const [items, setItems] = useState<RegularItem[]>([])
  // Bumped on every start so Run remounts with a fresh session
  const [round, setRound] = useState(0)
  const [finished, setFinished] = useState<RegularSession | null>(null)

  const available = useMemo(() => (dict ? trickyRegularItems(REGULAR_VERBS, dict) : []), [dict])

  const start = useCallback((source: RegularItem[], count: DrillLength) => {
    if (source.length === 0) return
    setRound((current) => current + 1)
    setItems(buildRound(source, count))
    setFinished(null)
    setStage('run')
  }, [])

  if (stage === 'run') {
    return (
      <RegularRun
        key={round}
        items={items}
        onFinish={(session) => {
          setFinished(session)
          setStage('result')
        }}
        onExit={() => setStage('setup')}
      />
    )
  }

  if (stage === 'result' && finished) {
    const summary = drillSummary(finished, (item) => item.verb.base)
    return (
      <RegularResult
        summary={summary}
        onPracticeMistakes={() => start(summary.missed, 'all')}
        onNewRound={() => start(available, length)}
        onBack={() => navigate('/verbs/regular')}
      />
    )
  }

  return (
    <RegularSetup
      available={available.length}
      loading={!dict && !error}
      error={error}
      length={length}
      onLengthChange={setLength}
      onStart={() => start(available, length)}
      onRetry={retry}
      onBack={() => navigate('/verbs/regular')}
    />
  )
}
