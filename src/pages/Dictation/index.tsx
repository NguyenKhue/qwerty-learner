import DictationResult from './Result'
import DictationRun from './Run'
import DictationSetup from './Setup'
import { InlineLoading, LoadingUI } from '@/components/Loading'
import { ModeFrame, ModePage, PageMessage } from '@/components/ModePage'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { call } from '@/data/rpc'
import { useLive } from '@/data/useLive'
import { toItems } from '@/utils/dictation/items'
import type { DictationItem } from '@/utils/dictation/items'
import { restoreResult, toSavedResult } from '@/utils/dictation/result'
import type { DictationStatus, DictationVideo } from '@/utils/dictation/types'
import { isVideoId } from '@/utils/dictation/videoId'
import { retryItems, summarize } from '@/utils/sentences/session'
import type { SentenceSession, SentenceSummary } from '@/utils/sentences/session'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'

type Step = NonNullable<DictationStatus['step']>
const STEPS: Step[] = ['subtitles', 'transcribing', 'sentences', 'translating']
const SUBTITLE_KIND: Record<DictationVideo['subtitleKind'], string> = {
  manual: 'subtitles by people',
  auto: 'automatic subtitles',
  whisper: 'subtitles made by Whisper from the audio',
}

/** Heard by screen readers only: the screen shows a spinner and the step bars. */
const STEP_LABEL: Record<Step, string> = {
  subtitles: 'Fetching the subtitles',
  transcribing: 'Making subtitles from the audio with Whisper',
  sentences: 'Splitting the subtitles into sentences',
  translating: 'Translating into Vietnamese',
}

/** A spinner over three short bars: done steps are filled, the current one pulses. */
function PreparingAnimation({ step }: { step?: Step }) {
  const current = step ? STEPS.indexOf(step) : 0
  return (
    <div className="flex flex-col items-center gap-5 py-10">
      <LoadingUI />
      <div className="flex gap-2" aria-hidden>
        {STEPS.map((s, i) => (
          <span
            key={s}
            className={`h-1.5 w-10 rounded-full transition-colors duration-300 ${
              i < current ? 'bg-primary' : i === current ? 'animate-pulse bg-primary' : 'bg-muted'
            }`}
          />
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {STEP_LABEL[step ?? 'subtitles']}
      </p>
    </div>
  )
}

/** `/dictation` chooses a video; `/dictation/:videoId` prepares it if needed and runs it. */
export default function DictationPage() {
  const { videoId } = useParams()
  const navigate = useNavigate()

  if (!videoId) return <DictationSetup onOpen={(id) => navigate(`/dictation/${id}`)} />
  if (!isVideoId(videoId)) {
    return (
      <ModeFrame>
        <PageMessage text="That is not a YouTube video." tone="error" />
      </ModeFrame>
    )
  }
  return <VideoScreen key={videoId} id={videoId} onBack={() => navigate('/dictation')} />
}

type Phase =
  | { kind: 'intro' }
  | { kind: 'run'; items: DictationItem[]; practice: boolean; base: { correct: number; wrong: number }; key: number }
  | { kind: 'result'; summary: SentenceSummary<DictationItem>; retry: DictationItem[] }

/** `?view=result` keeps the finish screen open across a reload. */
const VIEW_PARAM = 'view'
const RESULT_VIEW = 'result'

function VideoScreen({ id, onBack }: { id: string; onBack: () => void }) {
  const video = useLive(() => call('dictation.get', id), [`dictation:${id}`], [id])
  const status = useLive(() => call('dictation.status', id), [`dictation:${id}`], [id])
  const [phase, setPhaseState] = useState<Phase>({ kind: 'intro' })
  const [searchParams, setSearchParams] = useSearchParams()
  const resultInUrl = searchParams.get(VIEW_PARAM) === RESULT_VIEW
  // The finish screen of a run (not of a practice) is in the URL, so a reload opens it again from the saved result
  const setPhase = useCallback(
    (next: Phase, saved = false) => {
      setPhaseState(next)
      setSearchParams(
        (params) => {
          const copy = new URLSearchParams(params)
          if (saved) copy.set(VIEW_PARAM, RESULT_VIEW)
          else copy.delete(VIEW_PARAM)
          return copy
        },
        { replace: true },
      )
    },
    [setSearchParams],
  )
  const [startError, setStartError] = useState('')
  // Removing asks again on the page itself: a browser dialog can be blocked or dismissed without being seen
  const [confirmRemove, setConfirmRemove] = useState(false)
  const runKey = useRef(0)

  const prepare = useCallback(() => {
    setStartError('')
    call('dictation.prepare', id).catch((error: unknown) => setStartError(error instanceof Error ? error.message : 'Could not start'))
  }, [id])

  const showSaved = useCallback(
    (loaded: DictationVideo) => {
      const result = loaded.progress?.result
      if (!result) return
      setPhase({ kind: 'result', ...restoreResult(result, loaded.sentences) }, true)
    },
    [setPhase],
  )

  // A reload of the finish screen opens it again, once the video is loaded
  const reopened = useRef(false)
  useEffect(() => {
    if (reopened.current || !video) return
    reopened.current = true
    if (resultInUrl && phase.kind === 'intro') {
      if (video.progress?.result) showSaved(video)
      else setPhase({ kind: 'intro' })
    }
  }, [video, resultInUrl, phase.kind, showSaved, setPhase])

  // A video that is not cached yet is prepared as soon as it is opened
  const missing = video === null
  useEffect(() => {
    if (missing) prepare()
  }, [missing, prepare])

  const start = (video: DictationVideo, from: number, items?: DictationItem[], practice = false) => {
    const base = from > 0 && video.progress ? { correct: video.progress.correct, wrong: video.progress.wrong } : { correct: 0, wrong: 0 }
    const list = items ?? toItems(video.sentences, from)
    if (list.length === 0) return
    runKey.current += 1
    setPhase({ kind: 'run', items: list, practice, base, key: runKey.current })
  }

  if (video === undefined || status === undefined) {
    return (
      <ModeFrame>
        <InlineLoading />
      </ModeFrame>
    )
  }

  if (video === null) {
    const failed = status.state === 'error' ? status.error : undefined
    return (
      <ModeFrame>
        <ModePage title="Preparing the video" onBack={onBack} backLabel="Dictation">
          <Card className="space-y-4 p-6">
            {failed ? (
              <>
                <p role="alert" className="text-destructive">
                  {failed.message}
                </p>
                <div className="flex gap-2">
                  <Button onClick={prepare}>Try again</Button>
                  <Button variant="outline" onClick={onBack}>
                    Choose another video
                  </Button>
                </div>
              </>
            ) : (
              <PreparingAnimation step={status.step} />
            )}
            {startError && (
              <p role="alert" className="text-sm text-destructive">
                {startError}
              </p>
            )}
          </Card>
        </ModePage>
      </ModeFrame>
    )
  }

  if (phase.kind === 'run') {
    const save = (session: SentenceSession<DictationItem>) => {
      if (phase.practice || session.results.length === 0) return
      const last = session.results[session.results.length - 1].item
      const done = session.index >= session.items.length
      const totals = summarize(session)
      call('dictation.saveProgress', id, {
        position: done ? video.sentences.length : last.index + 1,
        correct: phase.base.correct + totals.typed,
        wrong: phase.base.wrong + totals.wrong,
        finished: done,
        ...(done ? { result: toSavedResult(totals, retryItems(session)) } : {}),
      }).catch(() => undefined)
    }
    return (
      <DictationRun
        key={phase.key}
        videoId={id}
        items={phase.items}
        total={video.sentences.length}
        onExit={() => setPhase({ kind: 'intro' })}
        onProgress={save}
        onFinish={(session) => setPhase({ kind: 'result', summary: summarize(session), retry: retryItems(session) }, !phase.practice)}
      />
    )
  }

  if (phase.kind === 'result') {
    return (
      <DictationResult
        summary={phase.summary}
        onPractiseMistakes={() => start(video, 0, phase.retry, true)}
        onReplayVideo={() => start(video, 0)}
        onBack={onBack}
      />
    )
  }

  const progress = video.progress
  const last = progress?.result
  const resumeAt =
    progress && !progress.finished && progress.position > 0 && progress.position < video.sentences.length ? progress.position : 0
  return (
    <ModeFrame>
      <ModePage title={video.title} onBack={onBack} backLabel="Dictation">
        <Card className="space-y-4 p-6">
          <div className="space-y-1 text-sm text-muted-foreground">
            <p>
              {video.channel} · {video.sentences.length} sentences · {SUBTITLE_KIND[video.subtitleKind]}
            </p>
            {video.subtitleKind !== 'manual' && (
              <p>Automatic subtitles can contain mistakes: when a sentence sounds different, trust your ears.</p>
            )}
            {video.note && <p>{video.note}</p>}
            {progress?.finished && <p>You finished this video.</p>}
            {last && (
              <p>
                Last result: <span className="num">{Math.round(last.wpm)}</span> WPM ·{' '}
                <span className="num">{Math.round(last.accuracy * 100)}%</span> accuracy ·{' '}
                {last.missed.length + last.missedMore === 0
                  ? 'no mistakes'
                  : `${last.missed.length + last.missedMore} ${
                      last.missed.length + last.missedMore === 1 ? 'sentence' : 'sentences'
                    } to review`}
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {resumeAt > 0 ? (
              <>
                <Button onClick={() => start(video, resumeAt)}>Continue at sentence {resumeAt + 1}</Button>
                <Button variant="outline" onClick={() => start(video, 0)}>
                  Start over
                </Button>
                {last && (
                  <Button variant="outline" onClick={() => showSaved(video)}>
                    See last results
                  </Button>
                )}
              </>
            ) : progress?.finished && last ? (
              <>
                <Button onClick={() => showSaved(video)}>See results</Button>
                <Button variant="outline" onClick={() => start(video, 0)}>
                  Start again
                </Button>
              </>
            ) : (
              <Button onClick={() => start(video, 0)}>{progress?.finished ? 'Start again' : 'Start'}</Button>
            )}
            {!confirmRemove && (
              <Button variant="ghost" className="ml-auto text-destructive hover:text-destructive" onClick={() => setConfirmRemove(true)}>
                Remove
              </Button>
            )}
          </div>
          {confirmRemove && (
            <div
              role="group"
              aria-label="Remove this video"
              className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-xl border border-destructive/30 bg-destructive/[.08] px-4 py-3"
            >
              <p className="mr-auto min-w-0 text-sm">
                <span className="font-semibold">Remove this video?</span>{' '}
                <span className="text-muted-foreground">
                  {resumeAt > 0 || last ? 'Its sentences and your progress are deleted.' : 'Its sentences are deleted.'}
                </span>
              </p>
              <div className="ml-auto flex gap-2">
                <Button size="sm" variant="ghost" autoFocus onClick={() => setConfirmRemove(false)}>
                  Cancel
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => {
                    // Leave first: once the cache is gone this screen would start preparing the video again
                    onBack()
                    call('dictation.remove', id).catch(() => undefined)
                  }}
                >
                  Remove
                </Button>
              </div>
            </div>
          )}
        </Card>
      </ModePage>
    </ModeFrame>
  )
}
