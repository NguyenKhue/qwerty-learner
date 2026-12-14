import KeyButton from './KeyButton'
import LetterSlots from './LetterSlots'
import MeaningCard from './MeaningCard'
import RetypeCard from './RetypeCard'
import Reveal, { Example } from './Reveal'
import { ModeFrame } from '@/components/ModePage'
import ScrollCenter from '@/components/ScrollCenter'
import { Button } from '@/components/ui/button'
import type { ICardProgress } from '@/core/records'
import type { Word } from '@/core/typings'
import { gradeFor, hintCells } from '@/features/recall/lib/answer'
import { enterAccepted } from '@/features/recall/lib/keys'
import type { RecallSession } from '@/features/recall/lib/session'
import { createRecallSession, currentWord, isComplete, next, setInput, skipRetype, submit, takeHint } from '@/features/recall/lib/session'
import { isDueWord, revealInfo } from '@/features/recall/lib/words'
import { pronunciationIsOpenAtom } from '@/store'
import { reviewQuizAnswer } from '@/utils/db/card-progress'
import { isActivatableButton } from '@/utils/keyboard'
import { cn } from '@/utils/ui'
import { useAtomValue } from 'jotai'
import type React from 'react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useHotkeys } from 'react-hotkeys-hook'

type Props = {
  dictId: string
  words: Word[]
  cards: ICardProgress[]
  onFinish: (session: RecallSession) => void
  /** A grade could not be saved. It may come after the run has ended, so the page above keeps the list. */
  onSaveFailed: (word: string) => void
  onExit: () => void
}

const keyOf = (e: KeyboardEvent | React.KeyboardEvent) => {
  const native = 'nativeEvent' in e ? e.nativeEvent : e
  return { repeat: e.repeat, isComposing: native.isComposing, keyCode: native.keyCode }
}

export default function RecallRun({ dictId, words, cards, onFinish, onSaveFailed, onExit }: Props) {
  const [session, setSession] = useState(() => createRecallSession(words))
  // Handlers read this ref (updated synchronously) so a fast double key press cannot act on a stale session
  const sessionRef = useRef(session)
  // When the current step (word and phase) appeared: Enter is ignored for a moment after, see enterAccepted
  const shownAt = useRef(0)
  const update = useCallback((nextSession: RecallSession) => {
    const before = sessionRef.current
    if (nextSession.phase !== before.phase || nextSession.index !== before.index) shownAt.current = Date.now()
    sessionRef.current = nextSession
    setSession(nextSession)
  }, [])
  const now = useMemo(() => Date.now(), [])
  const pronunciationIsOpen = useAtomValue(pronunciationIsOpenAtom)
  // The one text field of the run. It stays mounted from word to word and phase to phase, so it keeps the focus
  // (and a phone keeps its on-screen keyboard open)
  const field = useRef<HTMLInputElement>(null)
  const refocus = (action: () => void) => {
    action()
    field.current?.focus()
  }

  const onSubmit = useCallback(() => {
    const before = sessionRef.current
    const after = submit(before)
    if (after === before) return
    update(after)
    const result = after.results[after.results.length - 1]
    const grade = gradeFor(result.correct, result.hinted)
    if (grade === null) return
    // Decided inside the database transaction from the card's current state (it may have changed in another tab)
    const name = result.word.name
    reviewQuizAnswer(dictId, name, grade).catch(() => onSaveFailed(name))
  }, [dictId, update, onSaveFailed])

  const onNext = useCallback(() => update(next(sessionRef.current)), [update])
  const onSkip = useCallback(() => update(skipRetype(sessionRef.current)), [update])

  // Enter goes on after a right answer when the focus is not in the field (the field handles its own keys)
  useHotkeys(
    'enter',
    (e) => {
      if (enterAccepted(keyOf(e), shownAt.current, Date.now())) onNext()
    },
    { enabled: session.phase === 'correct', preventDefault: true, ignoreEventWhen: (e) => isActivatableButton(e.target) },
    [onNext],
  )

  useEffect(() => {
    if (isComplete(session)) onFinish(session)
  }, [session, onFinish])

  const exit = () => {
    if (
      sessionRef.current.results.length > 0 &&
      !window.confirm('Leave recall? Answers so far are saved to your study schedule, but this score will be lost.')
    ) {
      field.current?.focus()
      return
    }
    onExit()
  }

  const word = currentWord(session)
  if (!word) return null

  const { phase } = session
  const total = session.words.length
  const done = session.index + (phase === 'answer' ? 0 : 1)
  const result = phase === 'answer' ? null : session.results[session.results.length - 1]
  const autoPlay = result && pronunciationIsOpen ? `${session.index}:${word.name}` : null
  const { example } = revealInfo(word)

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      const current = sessionRef.current
      if (current.phase === 'answer' && enterAccepted(keyOf(e), 0, Date.now())) onSubmit()
      else if (current.phase === 'correct' && enterAccepted(keyOf(e), shownAt.current, Date.now())) onNext()
    } else if (e.key === 'Tab' && !e.shiftKey) {
      // Tab is the hint while answering; later it would only move the focus out of the field and stop the typing
      e.preventDefault()
      update(takeHint(sessionRef.current))
    } else if (e.key === 'Escape' && sessionRef.current.phase === 'retype') {
      e.preventDefault()
      onSkip()
    }
  }

  const fieldLabel =
    phase === 'answer' ? 'The English word' : phase === 'retype' ? `Type ${word.name} again` : 'Press Enter for the next word'

  return (
    <ModeFrame>
      <ScrollCenter className="max-w-[520px]">
        <div className="w-full">
          <div className="mb-2.5 flex items-center justify-between text-sm">
            <span className="num text-muted-foreground">
              {session.index + 1} / {total}
            </span>
            <Button variant="ghost" size="sm" className="h-11 text-muted-foreground" onClick={exit}>
              Exit
            </Button>
          </div>
          <div
            className="mb-7 h-1 overflow-hidden rounded bg-muted"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={done}
          >
            <i
              className="block h-full rounded bg-primary transition-[width] duration-base ease-out"
              style={{ width: `${(done / total) * 100}%` }}
            />
          </div>

          {/* One column whose children keep their places, so the text field below is never remounted */}
          <div className="flex w-full flex-col items-center">
            {phase === 'answer' && <MeaningCard word={word} due={isDueWord(word, cards, now)} />}
            {phase === 'answer' && session.hinted && (
              <div className="mt-10 w-full">
                <LetterSlots hint={hintCells(word.name)} />
              </div>
            )}
            {result && (
              <div className="mt-3 w-full">
                <Reveal word={word} typed={result.typed} correct={result.correct} autoPlay={autoPlay} />
              </div>
            )}
            <div
              className={
                phase === 'answer'
                  ? cn('flex w-full justify-center', session.hinted ? 'mt-[26px]' : 'mt-10')
                  : phase === 'retype'
                  ? 'relative mt-[22px] w-full'
                  : 'relative h-0 w-full overflow-hidden'
              }
            >
              {phase === 'retype' && (
                <RetypeCard word={word.name} input={session.input} retyped={session.retyped} onSkip={() => refocus(onSkip)} />
              )}
              <input
                ref={field}
                autoFocus
                enterKeyHint="done"
                value={phase === 'correct' ? '' : session.input}
                onChange={(e) => {
                  if (sessionRef.current.phase !== 'correct') update(setInput(sessionRef.current, e.target.value))
                }}
                onKeyDown={onKeyDown}
                placeholder={phase === 'answer' ? 'Type the word' : undefined}
                aria-label={fieldLabel}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                className={
                  phase === 'answer'
                    ? 'w-full max-w-[340px] border-0 border-b-2 border-primary bg-transparent px-2 pb-2.5 text-center text-[40px] font-semibold tracking-[.02em] text-foreground outline-none placeholder:text-[28px] placeholder:font-normal placeholder:text-muted-foreground/[.45] focus-visible:border-primary'
                    : phase === 'retype'
                    ? 'absolute inset-0 h-full w-full cursor-text bg-transparent text-transparent caret-transparent outline-none'
                    : 'absolute left-0 top-0 h-px w-px bg-transparent text-transparent caret-transparent opacity-0 outline-none'
                }
              />
            </div>
            {phase === 'answer' && session.hinted && (
              <p className="mb-0 mt-3.5 text-center text-sm text-muted-foreground">
                {Array.from(word.name).filter((c) => /\p{L}/u.test(c)).length} letters. A hinted answer does not count as a review.
              </p>
            )}
            {phase === 'answer' && (
              <div className="mt-4 flex justify-center gap-2 text-sm text-muted-foreground">
                <KeyButton keyLabel="Enter" label="Check" onClick={() => refocus(onSubmit)} />
                {!session.hinted && (
                  <KeyButton keyLabel="Tab" label="Hint" onClick={() => refocus(() => update(takeHint(sessionRef.current)))} />
                )}
              </div>
            )}
            {result && example && (
              <div className="mt-5 w-full">
                <Example example={example} />
              </div>
            )}
            {phase === 'correct' && (
              <div className="mt-[26px] flex justify-center text-sm text-muted-foreground">
                <KeyButton keyLabel="Enter" label="Next" onClick={() => refocus(onNext)} />
              </div>
            )}
          </div>
        </div>
      </ScrollCenter>
    </ModeFrame>
  )
}
