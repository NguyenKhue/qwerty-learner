import KeyButton from './KeyButton'
import LetterSlots from './LetterSlots'
import MeaningCard from './MeaningCard'
import RetypeCard from './RetypeCard'
import Reveal, { Example } from './Reveal'
import { ModeFrame } from '@/components/ModePage'
import ScrollCenter from '@/components/ScrollCenter'
import { Button } from '@/components/ui/button'
import { pronunciationIsOpenAtom } from '@/store'
import type { Word } from '@/typings'
import { reviewQuizAnswer } from '@/utils/db/card-progress'
import type { ICardProgress } from '@/utils/db/record'
import { gradeFor, hintCells } from '@/utils/recall/answer'
import type { RecallSession } from '@/utils/recall/session'
import { createRecallSession, currentWord, isComplete, next, setInput, skipRetype, submit, takeHint } from '@/utils/recall/session'
import { isDueWord, revealInfo } from '@/utils/recall/words'
import { useAtomValue } from 'jotai'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useHotkeys } from 'react-hotkeys-hook'

type Props = {
  dictId: string
  words: Word[]
  cards: ICardProgress[]
  onFinish: (session: RecallSession, failedWords: string[]) => void
  onExit: () => void
}

export default function RecallRun({ dictId, words, cards, onFinish, onExit }: Props) {
  const [session, setSession] = useState(() => createRecallSession(words))
  // Handlers read this ref (updated synchronously) so a fast double key press cannot act on a stale session
  const sessionRef = useRef(session)
  const update = useCallback((nextSession: RecallSession) => {
    sessionRef.current = nextSession
    setSession(nextSession)
  }, [])
  const [failedWords, setFailedWords] = useState<string[]>([])
  const failedRef = useRef(failedWords)
  failedRef.current = failedWords
  const now = useMemo(() => Date.now(), [])
  const pronunciationIsOpen = useAtomValue(pronunciationIsOpenAtom)
  const field = useRef<HTMLInputElement>(null)
  // A click on Check or Hint moves focus to the button: give it back to the field so typing goes on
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
    reviewQuizAnswer(dictId, name, grade).catch(() => setFailedWords((previous) => previous.concat(name)))
  }, [dictId, update])

  const onNext = useCallback(() => update(next(sessionRef.current)), [update])

  // Enter goes on after a right answer; a held key (repeat) must not skip the verdict
  useHotkeys(
    'enter',
    (e) => {
      if (!e.repeat) onNext()
    },
    { enabled: session.phase === 'correct', preventDefault: true },
    [onNext],
  )

  useEffect(() => {
    if (isComplete(session)) onFinish(session, failedRef.current)
  }, [session, onFinish])

  const exit = () => {
    if (
      sessionRef.current.results.length > 0 &&
      !window.confirm('Leave recall? Answers so far are saved to your study schedule, but this score will be lost.')
    )
      return
    onExit()
  }

  const word = currentWord(session)
  if (!word) return null

  const total = session.words.length
  const done = session.index + (session.phase === 'answer' ? 0 : 1)
  const result = session.phase === 'answer' ? null : session.results[session.results.length - 1]
  const autoPlay = result && pronunciationIsOpen ? `${session.index}:${word.name}` : null
  const { example } = revealInfo(word)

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

          {session.phase === 'answer' ? (
            <>
              <MeaningCard word={word} due={isDueWord(word, cards, now)} />
              <div className="mt-10 flex flex-col items-center">
                {session.hinted && (
                  <div className="mb-[26px] w-full">
                    <LetterSlots hint={hintCells(word.name)} />
                  </div>
                )}
                <input
                  key={session.index}
                  ref={field}
                  autoFocus
                  enterKeyHint="done"
                  value={session.input}
                  onChange={(e) => update(setInput(sessionRef.current, e.target.value))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      if (!e.repeat) onSubmit()
                    } else if (e.key === 'Tab' && !e.shiftKey) {
                      e.preventDefault()
                      update(takeHint(sessionRef.current))
                    }
                  }}
                  placeholder="Type the word"
                  aria-label="The English word"
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  className="w-full max-w-[340px] border-0 border-b-2 border-primary bg-transparent px-2 pb-2.5 text-center text-[40px] font-semibold tracking-[.02em] text-foreground outline-none placeholder:text-[28px] placeholder:font-normal placeholder:text-muted-foreground/[.45] focus-visible:border-primary"
                />
                {session.hinted && (
                  <p className="mb-0 mt-3.5 text-center text-sm text-muted-foreground">
                    {Array.from(word.name).filter((c) => /\p{L}/u.test(c)).length} letters. A hinted answer does not count as a review.
                  </p>
                )}
                <div className="mt-4 flex justify-center gap-2 text-sm text-muted-foreground">
                  <KeyButton keyLabel="Enter" label="Check" onClick={() => refocus(onSubmit)} />
                  {!session.hinted && (
                    <KeyButton keyLabel="Tab" label="Hint" onClick={() => refocus(() => update(takeHint(sessionRef.current)))} />
                  )}
                </div>
              </div>
            </>
          ) : (
            result && (
              <div className="mt-3 flex flex-col items-center">
                <Reveal word={word} typed={result.typed} correct={result.correct} autoPlay={autoPlay} />
                {session.phase === 'retype' && (
                  <RetypeCard
                    word={word.name}
                    input={session.input}
                    retyped={session.retyped}
                    onInput={(value) => update(setInput(sessionRef.current, value))}
                    onSkip={() => update(skipRetype(sessionRef.current))}
                  />
                )}
                {example && (
                  <div className="mt-5 w-full">
                    <Example example={example} />
                  </div>
                )}
                {session.phase === 'correct' && (
                  <div className="mt-[26px] flex justify-center text-sm text-muted-foreground">
                    <KeyButton keyLabel="Enter" label="Next" onClick={onNext} />
                  </div>
                )}
              </div>
            )
          )}
        </div>
      </ScrollCenter>
    </ModeFrame>
  )
}
