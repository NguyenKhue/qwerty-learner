import PhraseResult from '../Drill/Result'
import PhraseRun, { type PhraseSession } from '../Drill/Run'
import SwitchSetup from './Setup'
import { displayText } from '@/features/email/lib/markup'
import { type PhraseQuestion, type SwitchDirection, buildSwitchRound, switchPool } from '@/features/email/lib/pool'
import { EMAIL_PHRASES, EMAIL_SITUATIONS } from '@/resources/emailPhrases'
import { type DrillLength, drillSummary } from '@/utils/drill/session'
import { useCallback, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

type Stage = 'setup' | 'run' | 'result'

const titles = new Map(EMAIL_SITUATIONS.map((s) => [s.id, s.title]))

function SwitchPrompt({ question }: { question: PhraseQuestion }) {
  const { phrase, source } = question
  if (!source) return null
  return (
    <>
      <p className="text-sm text-muted-foreground">
        {titles.get(phrase.situation)} · {phrase.function}
      </p>
      <p className="text-2xl font-semibold leading-snug">{displayText(source.text)}</p>
      <p lang="vi" className="text-sm text-muted-foreground">
        {source.vi}
      </p>
      <p className="text-sm font-medium text-primary">{phrase.register === 'informal' ? 'Write it informally' : 'Write it formally'}</p>
    </>
  )
}

export default function SwitchPage() {
  const navigate = useNavigate()
  const [direction, setDirection] = useState<SwitchDirection>('to-informal')
  const [length, setLength] = useState<DrillLength>(10)
  const [stage, setStage] = useState<Stage>('setup')
  const [items, setItems] = useState<PhraseQuestion[]>([])
  // Bumped on every start so Run remounts with a fresh session
  const [round, setRound] = useState(0)
  const [finished, setFinished] = useState<PhraseSession | null>(null)
  const [failed, setFailed] = useState<string[]>([])

  const available = useMemo(() => switchPool(EMAIL_PHRASES, direction), [direction])

  const start = useCallback((source: PhraseQuestion[], count: DrillLength) => {
    if (source.length === 0) return
    setRound((current) => current + 1)
    setItems(buildSwitchRound(source, count))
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
        renderPrompt={(question) => <SwitchPrompt question={question} />}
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
        title="Switch register"
        summary={summary}
        failed={failed}
        onPracticeMistakes={() => start(summary.missed, 'all')}
        onNewRound={() => start(available, length)}
        onBack={() => navigate('/email')}
      />
    )
  }

  return (
    <SwitchSetup
      direction={direction}
      onDirectionChange={setDirection}
      // A round asks each pair once, so Both counts pairs, not directions
      available={direction === 'both' ? available.length / 2 : available.length}
      length={length}
      onLengthChange={setLength}
      onStart={() => start(available, length)}
      onBack={() => navigate('/email')}
    />
  )
}
