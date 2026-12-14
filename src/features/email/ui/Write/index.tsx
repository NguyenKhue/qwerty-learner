import PhraseResult from '../Drill/Result'
import PhraseRun, { type PhraseSession } from '../Drill/Run'
import WriteSetup from './Setup'
import { type PhraseQuestion, type RegisterChoice, writePool } from '@/features/email/lib/pool'
import { EMAIL_PHRASES, EMAIL_SITUATIONS } from '@/resources/emailPhrases'
import { type DrillLength, buildRound, drillSummary } from '@/utils/drill/session'
import { useCallback, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

type Stage = 'setup' | 'run' | 'result'

const titles = new Map(EMAIL_SITUATIONS.map((s) => [s.id, s.title]))

function WritePrompt({ question }: { question: PhraseQuestion }) {
  const { phrase } = question
  return (
    <>
      <p className="text-sm text-muted-foreground">
        {titles.get(phrase.situation)} · {phrase.function} · {phrase.register}
      </p>
      <p lang="vi" className="text-2xl font-semibold leading-snug">
        {phrase.vi}
      </p>
    </>
  )
}

export default function WritePage() {
  const navigate = useNavigate()
  const [situation, setSituation] = useState('all')
  const [register, setRegister] = useState<RegisterChoice>('both')
  const [length, setLength] = useState<DrillLength>(10)
  const [stage, setStage] = useState<Stage>('setup')
  const [items, setItems] = useState<PhraseQuestion[]>([])
  // Bumped on every start so Run remounts with a fresh session
  const [round, setRound] = useState(0)
  const [finished, setFinished] = useState<PhraseSession | null>(null)
  const [failed, setFailed] = useState<string[]>([])

  const available = useMemo(() => writePool(EMAIL_PHRASES, situation, register), [situation, register])

  const start = useCallback((source: PhraseQuestion[], count: DrillLength) => {
    if (source.length === 0) return
    setRound((current) => current + 1)
    setItems(buildRound(source, count))
    setFinished(null)
    setFailed([])
    setStage('run')
  }, [])

  const onSaveFailed = useCallback((name: string) => {
    setFailed((previous) => (previous.includes(name) ? previous : previous.concat(name)))
  }, [])

  if (stage === 'run') {
    return (
      <PhraseRun
        key={round}
        items={items}
        renderPrompt={(question) => <WritePrompt question={question} />}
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
    const summary = drillSummary(finished, (question) => question.phrase.id)
    return (
      <PhraseResult
        title="Write phrases"
        summary={summary}
        failed={failed}
        onPracticeMistakes={() => start(summary.missed, 'all')}
        onNewRound={() => start(available, length)}
        onBack={() => navigate('/email')}
      />
    )
  }

  return (
    <WriteSetup
      situation={situation}
      onSituationChange={setSituation}
      register={register}
      onRegisterChange={setRegister}
      available={available.length}
      length={length}
      onLengthChange={setLength}
      onStart={() => start(available, length)}
      onBack={() => navigate('/email')}
    />
  )
}
