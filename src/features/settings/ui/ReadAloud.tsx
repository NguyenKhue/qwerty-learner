import { Panel } from '@/components/ModePage'
import { Button } from '@/components/ui/button'
import { Segmented } from '@/components/ui/segmented'
import { SettingRow } from '@/components/ui/switch'
import { sentenceRateAtom } from '@/features/settings/model/speech'
import { SENTENCE_RATES, type SentenceRate, sentenceRate, speakSentence, stopSpeaking } from '@/utils/grammar/speak'
import { useAtom } from 'jotai'
import { useEffect, useState } from 'react'
import IconPlayerStop from '~icons/tabler/player-stop'
import IconVolume from '~icons/tabler/volume'

const SPEEDS = SENTENCE_RATES.map((rate) => ({ value: rate, label: `${rate}×`, ariaLabel: `${rate} times` }))

const SAMPLE = 'This is how fast sentences are read in lessons, grammar and dictation.'

/** Settings → AI & speech: how fast the browser's voice reads sentences, with a line to hear it. */
export default function ReadAloudPanel() {
  const [rate, setRate] = useAtom(sentenceRateAtom)
  const [playing, setPlaying] = useState(false)
  // The stored value may be one this version does not offer; show what is really used
  const shown = SENTENCE_RATES.includes(rate) ? rate : sentenceRate()

  useEffect(() => () => stopSpeaking(), [])

  const listen = () => {
    if (playing) {
      stopSpeaking()
      return
    }
    if (speakSentence(SAMPLE, () => setPlaying(false))) setPlaying(true)
  }

  const choose = (next: SentenceRate) => {
    setRate(next)
    if (playing) stopSpeaking()
  }

  return (
    <Panel className="flex flex-col gap-4">
      <div>
        <h2 className="text-heading text-foreground">Read aloud</h2>
        <p className="text-sm text-muted-foreground">How the browser&apos;s voice reads sentences in lessons, grammar and dictation.</p>
      </div>
      <SettingRow label="Speed" description="1× is the voice's normal speed." stack>
        <Segmented label="Reading speed" options={SPEEDS} value={shown} onChange={choose} />
      </SettingRow>
      <div>
        <Button variant="outline" onClick={listen}>
          {playing ? <IconPlayerStop aria-hidden className="h-4 w-4" /> : <IconVolume aria-hidden className="h-4 w-4" />}
          {playing ? 'Stop' : 'Listen'}
        </Button>
      </div>
    </Panel>
  )
}
