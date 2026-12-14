import FormsResult from './Result'
import FormsRun, { type FormsSession } from './Run'
import FormsSetup from './Setup'
import { verbsInGroup } from '@/features/verbs/lib/forms'
import type { IrregularVerb, VerbGroupId } from '@/resources/irregularVerbs'
import { type DrillLength, buildRound, drillSummary } from '@/utils/drill/session'
import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'

type Stage = 'setup' | 'run' | 'result'

export default function FormsPracticePage() {
  const navigate = useNavigate()
  const [group, setGroup] = useState<VerbGroupId | 'all'>('all')
  const [length, setLength] = useState<DrillLength>(10)
  const [stage, setStage] = useState<Stage>('setup')
  const [items, setItems] = useState<IrregularVerb[]>([])
  // Bumped on every start so Run remounts with a fresh session
  const [round, setRound] = useState(0)
  const [finished, setFinished] = useState<FormsSession | null>(null)
  const [failed, setFailed] = useState<string[]>([])

  const available = verbsInGroup(group)

  const start = useCallback((source: IrregularVerb[], count: DrillLength) => {
    if (source.length === 0) return
    setRound((current) => current + 1)
    setItems(buildRound(source, count))
    setFinished(null)
    setFailed([])
    setStage('run')
  }, [])

  const onSaveFailed = useCallback((base: string) => {
    setFailed((previous) => (previous.includes(base) ? previous : previous.concat(base)))
  }, [])

  if (stage === 'run') {
    return (
      <FormsRun
        key={round}
        items={items}
        onSaveFailed={onSaveFailed}
        onFinish={(session) => {
          setFinished(session)
          setStage('result')
        }}
        onExit={() => setStage('setup')}
      />
    )
  }

  if (stage === 'result' && finished) {
    const summary = drillSummary(finished, (verb) => verb.base)
    return (
      <FormsResult
        summary={summary}
        failed={failed}
        onPracticeMistakes={() => start(summary.missed, 'all')}
        onNewRound={() => start(available, length)}
        onBack={() => navigate('/verbs')}
      />
    )
  }

  return (
    <FormsSetup
      group={group}
      onGroupChange={setGroup}
      available={available.length}
      length={length}
      onLengthChange={setLength}
      onStart={() => start(available, length)}
      onBack={() => navigate('/verbs')}
    />
  )
}
