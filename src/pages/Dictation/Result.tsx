import { LessonSpeechContext, SpeakLine } from '../Lessons/speech'
import IpaPhonetic from '@/components/IpaPhonetic'
import { ModeFrame } from '@/components/ModePage'
import ScrollCenter from '@/components/ScrollCenter'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useCmudictIpa } from '@/hooks/useCmudictIpa'
import { lessonIpaAtom } from '@/store/lessons'
import { sentenceIpa } from '@/utils/dictation/ipa'
import type { DictationItem } from '@/utils/dictation/items'
import { speakSentence, stopSpeaking } from '@/utils/grammar/speak'
import type { IpaDict } from '@/utils/lessons/ipa'
import type { SentenceResult, SentenceSummary } from '@/utils/sentences/session'
import { useAtom } from 'jotai'
import { type CSSProperties, Fragment, useCallback, useEffect, useMemo, useState } from 'react'

const staggerStep = (i: number) => ({ '--i': i } as CSSProperties)

function formatTime(ms: number): string {
  const totalSeconds = Math.round(ms / 1000)
  return `${Math.floor(totalSeconds / 60)}:${String(totalSeconds % 60).padStart(2, '0')}`
}

const mistakesOf = (result: SentenceResult<DictationItem>) => result.wrong + (result.peeked ? 1 : 0)

const ipaLineClass = 'mt-0.5 block text-[0.85em] font-normal text-muted-foreground'

/** A sentence's American IPA, drafted from CMUdict; its sounds can be tapped, a word CMUdict lacks stays as written. */
function SentenceIpa({ sentence, dict }: { sentence: string; dict: IpaDict }) {
  const segments = useMemo(() => sentenceIpa(sentence, dict), [sentence, dict])
  if (segments.length === 0) return null
  return (
    <span className={ipaLineClass}>
      /
      {segments.map((segment, index) => (
        <Fragment key={index}>
          {index > 0 && ' '}
          {segment.kind === 'ipa' ? (
            <IpaPhonetic phonetic={segment.phonetic} words={segment.words} />
          ) : (
            <span className="italic" title="Not in the pronunciation dictionary">
              {segment.text}
            </span>
          )}
        </Fragment>
      ))}
      /
    </span>
  )
}

/** The review list: each sentence with its play button, its IPA when `dict` is given, and its Vietnamese. */
function ReviewList({ results, dict }: { results: SentenceResult<DictationItem>[]; dict?: IpaDict }) {
  return (
    <ul className="space-y-3">
      {results.map((result, index) => (
        <li key={index} className="space-y-0.5">
          <p className="font-medium">
            {result.item.en}
            <SpeakLine text={result.item.en} />{' '}
            <span className="num whitespace-nowrap text-sm text-muted-foreground">
              {mistakesOf(result)} {mistakesOf(result) === 1 ? 'mistake' : 'mistakes'}
            </span>
            {dict && <SentenceIpa sentence={result.item.en} dict={dict} />}
          </p>
          {result.item.vi && <p className="text-sm text-muted-foreground">{result.item.vi}</p>}
        </li>
      ))}
    </ul>
  )
}

/** The review list with IPA lines: the 3.5 MB pronunciation dictionary is fetched only once the learner turns IPA on. */
function ReviewListWithIpa({ results }: { results: SentenceResult<DictationItem>[] }) {
  const { dict, error, retry } = useCmudictIpa()
  return (
    <>
      {error !== null && (
        <p className="text-sm text-muted-foreground">
          Couldn&apos;t load the IPA.{' '}
          <button type="button" className="underline underline-offset-2 hover:text-foreground" onClick={retry}>
            Retry
          </button>
        </p>
      )}
      <ReviewList results={results} dict={dict} />
    </>
  )
}

type Props = {
  summary: SentenceSummary<DictationItem>
  onPractiseMistakes: () => void
  onReplayVideo: () => void
  onBack: () => void
}

export default function DictationResult({ summary, onPractiseMistakes, onReplayVideo, onBack }: Props) {
  const stats = [
    { label: 'Speed', value: `${Math.round(summary.wpm)} WPM` },
    { label: 'Accuracy', value: `${Math.round(summary.accuracy * 100)}%` },
    { label: 'Time', value: formatTime(summary.ms) },
    { label: 'Sentences', value: String(summary.completed) },
  ]
  const hasMistakes = summary.missed.length > 0
  const [showIpa, setShowIpa] = useAtom(lessonIpaAtom)
  const [playing, setPlaying] = useState<string | null>(null)
  const play = useCallback((text: string) => {
    if (speakSentence(text, () => setPlaying((current) => (current === text ? null : current)))) setPlaying(text)
  }, [])
  const speech = useMemo(() => ({ playing, play }), [playing, play])

  useEffect(() => stopSpeaking, [])

  return (
    <ModeFrame>
      <ScrollCenter className="max-w-2xl">
        <div className="stagger flex w-full flex-col items-center gap-6">
          <Card className="w-full space-y-4" style={staggerStep(0)}>
            <p className="text-sm text-muted-foreground">Dictation finished</p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="num text-2xl font-semibold tracking-tight">{stat.value}</p>
                </div>
              ))}
            </div>
          </Card>

          {hasMistakes ? (
            <Card className="w-full space-y-2" style={staggerStep(1)}>
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-muted-foreground">Sentences to review</p>
                <Button
                  variant={showIpa ? 'default' : 'outline'}
                  size="sm"
                  aria-pressed={showIpa}
                  onClick={() => setShowIpa(!showIpa)}
                  title="Show the American IPA under every sentence"
                >
                  IPA
                </Button>
              </div>
              <LessonSpeechContext.Provider value={speech}>
                {showIpa ? <ReviewListWithIpa results={summary.missed} /> : <ReviewList results={summary.missed} />}
              </LessonSpeechContext.Provider>
              {summary.missedMore > 0 && <p className="text-sm text-muted-foreground">and {summary.missedMore} more</p>}
            </Card>
          ) : (
            <p className="font-medium text-accent" style={staggerStep(1)}>
              No mistakes. Well done!
            </p>
          )}

          <div className="flex flex-wrap justify-center gap-3" style={staggerStep(2)}>
            {hasMistakes && (
              <Button className="h-12 px-6 text-base shadow-2" onClick={onPractiseMistakes}>
                Practise mistakes
              </Button>
            )}
            <Button variant={hasMistakes ? 'outline' : 'default'} className="h-12 px-6 text-base shadow-2" onClick={onReplayVideo}>
              Replay the video
            </Button>
            <Button variant="outline" className="h-12 px-6 text-base" onClick={onBack}>
              Back to setup
            </Button>
          </div>
        </div>
      </ScrollCenter>
    </ModeFrame>
  )
}
