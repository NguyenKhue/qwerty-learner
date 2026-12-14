import PairsResult from './Result'
import PairsRun from './Run'
import PairsSetup from './Setup'
import { buildRound, pairSummary } from '@/features/ipa/lib/session'
import type { PairQuestion, PairSession } from '@/features/ipa/lib/session'
import { soundPairsContrastsAtom, soundPairsHistoryAtom, soundPairsLengthAtom } from '@/features/ipa/model/soundPairs'
import { SOUND_CONTRASTS, SOUND_PAIRS } from '@/resources/soundPairs'
import type { SoundPair } from '@/resources/soundPairs'
import { useAtom, useAtomValue } from 'jotai'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

type Stage = 'setup' | 'run' | 'result'

const ALL_CONTRAST_IDS = SOUND_CONTRASTS.map((contrast) => contrast.id)

/** The drill only offers 10 or 20 questions; a stored value from an older version falls back to 10. */
function sanitizeLength(value: number): number {
  return value === 20 ? 20 : 10
}

export default function PairsRoute() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const [contrastsStored, setContrasts] = useAtom(soundPairsContrastsAtom)
  const [lengthStored, setLength] = useAtom(soundPairsLengthAtom)
  const history = useAtomValue(soundPairsHistoryAtom)
  const length = sanitizeLength(lengthStored)

  const selected = useMemo(() => {
    if (contrastsStored === null) return ALL_CONTRAST_IDS
    return ALL_CONTRAST_IDS.filter((id) => contrastsStored.includes(id))
  }, [contrastsStored])

  const pairs = useMemo(() => SOUND_PAIRS.filter((pair) => selected.includes(pair.contrast)), [selected])

  const [stage, setStage] = useState<Stage>('setup')
  const [questions, setQuestions] = useState<PairQuestion[]>([])
  // Bumped on every start so Run remounts with a fresh session
  const [round, setRound] = useState(0)
  const [finished, setFinished] = useState<PairSession | null>(null)

  // A `?contrast=<id>` link from the IPA chart selects just that contrast, then leaves a clean URL behind
  const appliedContrast = useRef(false)
  useEffect(() => {
    if (appliedContrast.current) return
    appliedContrast.current = true
    const id = searchParams.get('contrast')
    if (!id || !ALL_CONTRAST_IDS.includes(id)) return
    setContrasts([id])
    const next = new URLSearchParams(searchParams)
    next.delete('contrast')
    setSearchParams(next, { replace: true })
  }, [searchParams, setContrasts, setSearchParams])

  const toggleContrast = useCallback(
    (id: string) => {
      setContrasts((stored) => {
        const current = stored === null ? ALL_CONTRAST_IDS : ALL_CONTRAST_IDS.filter((contrastId) => stored.includes(contrastId))
        return current.includes(id)
          ? current.filter((contrastId) => contrastId !== id)
          : ALL_CONTRAST_IDS.filter((contrastId) => current.includes(contrastId) || contrastId === id)
      })
    },
    [setContrasts],
  )

  const selectAll = useCallback(() => setContrasts(null), [setContrasts])
  const selectNone = useCallback(() => setContrasts([]), [setContrasts])

  const start = useCallback(
    (source?: SoundPair[], count?: number) => {
      const list = source ?? pairs
      if (list.length === 0) return
      setRound((current) => current + 1)
      setQuestions(buildRound(list, count ?? length))
      setFinished(null)
      setStage('run')
    },
    [pairs, length],
  )

  const finish = useCallback((session: PairSession) => {
    setFinished(session)
    setStage('result')
  }, [])

  if (stage === 'run') {
    return <PairsRun key={round} questions={questions} onFinish={finish} onExit={() => setStage('setup')} />
  }

  if (stage === 'result' && finished) {
    const summary = pairSummary(finished)
    return (
      <PairsResult
        summary={summary}
        results={finished.results}
        onPracticeMistakes={() => start(summary.missed, summary.missed.length)}
        onNewRound={() => start()}
        onBack={() => navigate('/ipa')}
      />
    )
  }

  return (
    <PairsSetup
      contrasts={selected}
      history={history}
      length={length}
      onToggleContrast={toggleContrast}
      onSelectAll={selectAll}
      onSelectNone={selectNone}
      onLengthChange={setLength}
      onStart={() => start()}
      onBack={() => navigate('/ipa')}
    />
  )
}
