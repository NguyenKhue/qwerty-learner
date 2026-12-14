import { autoPlayKey } from '../lib/autoplay'
import FlipCard from './FlipCard'
import IpaPhonetic from '@/components/IpaPhonetic'
import { ModeFrame } from '@/components/ModePage'
import ScrollCenter from '@/components/ScrollCenter'
import { WordPronunciationIcon } from '@/components/WordPronunciationIcon'
import { Button } from '@/components/ui/button'
import { Keycap } from '@/components/ui/keycap'
import { attachExtras } from '@/core/detail/sidecar'
import type { WordExtras } from '@/core/detail/sidecar'
import type { ICardProgress } from '@/core/records'
import type { QueueItem } from '@/core/srs/queue'
import { queueCounts } from '@/core/srs/queue'
import { GRADES, previewLabels } from '@/core/srs/scheduler'
import type { Grade } from '@/core/srs/scheduler'
import { createGrader } from '@/features/study/lib/grader'
import { createSession, currentItem, toggleFlip } from '@/features/study/lib/session'
import type { StudySession as SessionState } from '@/features/study/lib/session'
import { pronunciationIsOpenAtom } from '@/store'
import { reviewCard } from '@/utils/db/card-progress'
import { parseDetail } from '@/utils/detail/format'
import { isActivatableButton } from '@/utils/keyboard'
import { useAtomValue } from 'jotai'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useHotkeys } from 'react-hotkeys-hook'

// Space on a focused button must activate that button, not be swallowed by the hotkey
const ignoreFocusedButton = (e: KeyboardEvent) => isActivatableButton(e.target)

export type SessionSummary = { reviewed: number; again: number; practice?: boolean }

type Props = {
  dictId: string
  queue: QueueItem[]
  progress: ICardProgress[]
  reverse: boolean
  extras?: Record<string, WordExtras>
  /** A practice round: grades only move the card in this round, nothing is saved and the schedule stays as it is */
  practice?: boolean
  onFinish: (summary: SessionSummary) => void
}

// Grade colours are tokens only: the label carries the meaning, the surface stays quiet
const GRADE_STYLE: Record<Grade, string> = {
  again: 'text-destructive hover:bg-destructive/10',
  hard: 'text-foreground hover:bg-muted',
  good: 'text-primary hover:bg-primary/10',
  easy: 'text-accent hover:bg-accent/10',
}
const GRADE_NAME: Record<Grade, string> = { again: 'Again', hard: 'Hard', good: 'Good', easy: 'Easy' }

export default function StudySession({ dictId, queue, progress, reverse, extras, practice = false, onFinish }: Props) {
  const [session, setSession] = useState(() => createSession(queue))
  // The session guards read this ref, which is updated synchronously, instead of the value captured by the last render
  const sessionRef = useRef(session)
  const updateSession = useCallback((next: SessionState) => {
    sessionRef.current = next
    setSession(next)
  }, [])
  const [cards, setCards] = useState(() => new Map(progress.map((card): [string, ICardProgress] => [card.word, card])))
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const finished = useRef(false)

  const graderRef = useRef<(grade: Grade) => Promise<void>>()
  if (!graderRef.current) {
    graderRef.current = createGrader({
      getSession: () => sessionRef.current,
      setSession: updateSession,
      save: async (word, grade) => {
        if (practice) return
        const saved = await reviewCard(dictId, word, grade)
        setCards((prev) => {
          const next = new Map(prev)
          next.set(saved.word, saved)
          return next
        })
      },
      onBusy: (busy) => {
        setSaving(busy)
        if (busy) setError('')
      },
      onError: (e) => setError(e instanceof Error ? e.message : 'Could not save your answer'),
    })
  }

  const item = currentItem(session)
  const counts = queueCounts(session.queue)

  const finish = useCallback(() => {
    if (finished.current) return
    finished.current = true
    onFinish({ reviewed: sessionRef.current.reviewed, again: sessionRef.current.again, practice })
  }, [onFinish, practice])

  // The last card's grade is applied to the session before it is saved, so wait for the save: finishing earlier makes the overview
  // reload progress that still has that card as unseen/due, and it would be asked again.
  useEffect(() => {
    if (!item && !saving) finish()
  }, [item, saving, finish])

  const onFlip = useCallback(() => updateSession(toggleFlip(sessionRef.current)), [updateSession])
  const onGrade = useCallback((grade: Grade) => {
    graderRef.current?.(grade)
  }, [])

  useHotkeys('space', onFlip, { preventDefault: true, ignoreEventWhen: ignoreFocusedButton }, [onFlip])
  useHotkeys('1', () => onGrade('again'), [onGrade])
  useHotkeys('2', () => onGrade('hard'), [onGrade])
  useHotkeys('3', () => onGrade('good'), [onGrade])
  useHotkeys('4', () => onGrade('easy'), [onGrade])

  // One timestamp per shown/revealed card, so the labels do not depend on when React happens to re-render
  const currentName = item?.word.name
  const labelsNow = useMemo(() => Date.now(), [currentName, session.revealed]) // eslint-disable-line react-hooks/exhaustive-deps

  // The word is pronounced on its own, as in Typing (the pronunciation setting turns it off)
  const pronunciationIsOpen = useAtomValue(pronunciationIsOpenAtom)
  const playKey = autoPlayKey({ word: currentName, reverse, revealed: session.revealed, enabled: pronunciationIsOpen })

  if (!item) return null

  const { word } = item
  const phonetic = word.usphone || word.ukphone
  // Also shown in practice, as what a real review would schedule: the header says these grades are not saved
  const labels = previewLabels(cards.get(word.name), { dict: dictId, word: word.name }, labelsNow)

  const wordBlock = (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center gap-3">
        <span className="text-5xl font-semibold tracking-tight text-foreground sm:text-6xl">{word.name}</span>
        <WordPronunciationIcon key={word.name} autoPlay={playKey} word={word} lang="en" iconClassName="h-8 w-8" />
      </div>
      {phonetic && (
        <span className="text-lg text-muted-foreground">
          [<IpaPhonetic phonetic={phonetic} word={word.name} />]
        </span>
      )}
    </div>
  )
  const meaningBlock = (
    <ul className="space-y-1 text-center text-xl text-foreground">
      {word.trans.map((meaning, i) => (
        <li key={i}>{meaning}</li>
      ))}
    </ul>
  )

  // The sidecar of this set, when it has one, carries the long meanings that only the back of the card shows
  const shown = attachExtras([word], extras)[0]
  const detailLines = shown.detail ? parseDetail(shown.detail) : []
  const detailBlock =
    detailLines.length === 0 ? null : (
      <div className="space-y-2">
        {detailLines.map((line, i) =>
          i === 0 ? (
            <p key={i} className="text-lg font-semibold">
              {line.label ? `${line.label}: ${line.text}` : line.text}
            </p>
          ) : (
            <p key={i} className="text-sm leading-relaxed">
              {line.label ? (
                <>
                  <span className="font-semibold text-foreground">{line.label}</span>:{' '}
                  <span className="text-muted-foreground">{line.text}</span>
                </>
              ) : (
                line.text
              )}
            </p>
          ),
        )}
      </div>
    )

  const kindLabel = practice ? 'Practice' : item.kind === 'new' ? 'New' : 'Due'
  const front = (
    <div className="flex flex-col items-center gap-6">
      <span className="text-sm text-muted-foreground">{kindLabel}</span>
      {reverse ? meaningBlock : wordBlock}
    </div>
  )
  const back = reverse ? (
    <div className="flex flex-col items-center gap-6">
      {wordBlock}
      {detailBlock && <div className="w-full border-t border-border pt-6">{detailBlock}</div>}
    </div>
  ) : (
    // The word stays large on the back: this is where it is checked against what was recalled
    <div className={`flex flex-col gap-6 ${detailBlock ? '' : 'items-center'}`}>
      <div className={`flex flex-col gap-1 ${detailBlock ? '' : 'items-center'}`}>
        <span className="break-words text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{word.name}</span>
        {phonetic && <span className="text-muted-foreground">[{phonetic}]</span>}
      </div>
      {detailBlock ? <div className="border-t border-border pt-6">{detailBlock}</div> : meaningBlock}
    </div>
  )

  return (
    <ModeFrame>
      <ScrollCenter className="max-w-3xl gap-8">
        <div className="flex w-full items-center justify-between text-sm text-muted-foreground">
          {practice ? (
            <span>
              Practice · {session.queue.length} left
              <span className="ml-2 hidden sm:inline">· does not change your schedule</span>
            </span>
          ) : (
            <span>
              New {counts.new} · Due {counts.due}
            </span>
          )}
          <Button variant="outline" disabled={saving} onClick={finish}>
            Exit
          </Button>
        </div>

        {/* Keyed by the word so the scroll position of the back never leaks into the next card, and so the next card fades up */}
        <div key={word.name} className="w-full animate-enter-up">
          <FlipCard flipped={session.flipped} onFlip={onFlip} front={front} back={back} />
        </div>

        <p className="text-sm text-muted-foreground">
          Tap the card{' '}
          <span className="hidden md:inline">
            or press <Keycap>Space</Keycap>{' '}
          </span>
          to flip it
        </p>

        <p className="sr-only" aria-live="polite">
          {session.flipped ? `${word.name}: ${word.trans.join('; ')}` : `${kindLabel} card: ${reverse ? word.trans.join('; ') : word.name}`}
        </p>

        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}

        <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-4">
          {GRADES.map((grade, index) => (
            <button
              key={grade}
              disabled={!session.revealed}
              onClick={() => onGrade(grade)}
              className={`flex min-h-[56px] flex-col items-center justify-center rounded-xl border border-border bg-card px-3 text-sm font-semibold shadow-1 transition-[transform,box-shadow,background-color] duration-fast ease-out hover:-translate-y-0.5 hover:shadow-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 disabled:opacity-30 ${GRADE_STYLE[grade]}`}
            >
              <span className="flex items-center gap-2">
                <Keycap className="hidden md:inline-flex">{index + 1}</Keycap>
                {GRADE_NAME[grade]}
              </span>
              <span className="block text-xs font-normal text-muted-foreground">{labels[grade]}</span>
            </button>
          ))}
        </div>
      </ScrollCenter>
    </ModeFrame>
  )
}
